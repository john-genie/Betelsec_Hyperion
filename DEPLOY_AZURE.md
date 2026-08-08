# Deploying BetelSec to Azure App Service

## Prerequisites
- Microsoft Founders Hub account with active Azure subscription
- Azure CLI installed (`az` command)
- GitHub repo: `john-genie/BETELSECN`

## Step 1: Create Azure Resources

```bash
# Login to Azure
az login

# Create resource group (Central India for low latency)
az group create --name betelsec-rg --location centralindia

# Create App Service Plan (B1 is free with Founders Hub credits)
az appservice plan create \
  --name betelsec-plan \
  --resource-group betelsec-rg \
  --sku B1 \
  --is-linux

# Create the Web App
az webapp create \
  --name betelsec \
  --resource-group betelsec-rg \
  --plan betelsec-plan \
  --runtime "NODE:20-lts"

# Set startup command for Next.js standalone
az webapp config set \
  --name betelsec \
  --resource-group betelsec-rg \
  --startup-file "node server.js"
```

> **Note:** If `betelsec` is taken as an app name, choose another — it becomes `<name>.azurewebsites.net`.

## Step 2: Set Environment Variables

```bash
az webapp config appsettings set \
  --name betelsec \
  --resource-group betelsec-rg \
  --settings \
    GEMINI_API_KEY="<your-key>" \
    PORT=8080 \
    NODE_ENV=production \
    WEBSITE_NODE_DEFAULT_VERSION="~20"
```

## Step 3: Configure GitHub Actions (OIDC — no passwords)

### Create a Service Principal with Federated Credential

```bash
# Create the app registration
az ad app create --display-name "betelsec-deploy"

# Note the appId from the output, then:
APP_ID=<appId-from-above>

# Create service principal
az ad sp create --id $APP_ID

# Get your subscription ID
SUB_ID=$(az account show --query id -o tsv)

# Assign Contributor role
az role assignment create \
  --assignee $APP_ID \
  --role Contributor \
  --scope /subscriptions/$SUB_ID/resourceGroups/betelsec-rg

# Create federated credential for GitHub Actions
az ad app federated-credential create --id $APP_ID --parameters '{
  "name": "github-deploy",
  "issuer": "https://token.actions.githubusercontent.com",
  "subject": "repo:john-genie/BETELSECN:ref:refs/heads/main",
  "audiences": ["api://AzureADTokenExchange"]
}'
```

### Add Secrets to GitHub

Go to **GitHub → Settings → Secrets and variables → Actions** and add:

| Secret                  | Value                                 |
|------------------------|---------------------------------------|
| `AZURE_CLIENT_ID`     | The `appId` from step above           |
| `AZURE_TENANT_ID`     | `az account show --query tenantId -o tsv` |
| `AZURE_SUBSCRIPTION_ID` | `az account show --query id -o tsv`  |
| `GEMINI_API_KEY`       | Your Gemini API key                   |

## Step 4: Deploy

Push to `main` and the GitHub Action triggers automatically:

```bash
git add .
git commit -m "feat: add Azure App Service deployment"
git push origin main
```

Monitor at: **Azure Portal → App Services → betelsec → Deployment Center**

Your site will be live at: `https://betelsec.azurewebsites.net`

## Custom Domain (Optional)

```bash
# Add your domain
az webapp config hostname add \
  --webapp-name betelsec \
  --resource-group betelsec-rg \
  --hostname www.betelsec.com

# Enable managed SSL
az webapp config ssl bind \
  --name betelsec \
  --resource-group betelsec-rg \
  --certificate-thumbprint <thumbprint> \
  --ssl-type SNI
```

Or use the Azure Portal: **App Service → Custom domains → Add custom domain** — it walks you through DNS verification and free managed certificates.
