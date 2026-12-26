type PageHeadingProps = {
  description: string;
  title: string;
};

export function PageHeading({ description, title }: PageHeadingProps) {
  return (
    <div className="flex flex-col items-center pb-12 pt-32 text-center md:pb-16 md:pt-40">
      <h1 className="display display-md max-w-[13em]">{title}</h1>
      <p className="lead mt-6 max-w-[56ch] text-balance">{description}</p>
    </div>
  );
}
