import Image from 'next/image';

export const Logo = ({ className, ...props }: { className?: string } & React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("logo-anim-container relative", className)} {...props}>
    <Image
      src="/logo.png"
      alt="BetelSec Logo"
      width={32}
      height={32}
      className="object-contain"
      priority
    />
  </div>
);

function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
