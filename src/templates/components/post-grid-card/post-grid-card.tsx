type PostGridProps = {
  children: React.ReactNode;
};

export function PostGrid({ children }: PostGridProps) {
  return <div className="flex justify-center">{children}</div>;
}
