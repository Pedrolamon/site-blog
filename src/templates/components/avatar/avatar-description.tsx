type AvatarDescriptionProps = {
  children: React.ReactNode;
};

export default function AvatarDescription({
  children,
}: AvatarDescriptionProps) {
  return <div className="text-gray-300 tetxt-body-xs">{children}</div>;
}
