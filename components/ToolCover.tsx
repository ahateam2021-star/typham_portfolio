import Image from "next/image";

type ToolCoverProps = {
  className?: string;
  cover: string[];
  sizes: string;
};

/** Shows one wide screen, or two tall side panels, running off the edge of the stage. */
export function ToolCover({ className = "aspect-[4/3]", cover, sizes }: ToolCoverProps) {
  const [first, second] = cover;

  return (
    <div className={`stage ${className}`}>
      {second ? (
        <>
          <div className="screen left-[11%] top-[12%] aspect-[2/3] w-[38%] rounded-xl">
            <Image src={first} alt="" fill sizes={sizes} className="object-cover object-top" />
          </div>
          <div className="screen left-[53%] top-[26%] aspect-[2/3] w-[38%] rounded-xl">
            <Image src={second} alt="" fill sizes={sizes} className="object-cover object-top" />
          </div>
        </>
      ) : (
        <div className="screen left-[8%] top-[12%] h-full w-[118%] rounded-tl-xl">
          <Image src={first} alt="" fill sizes={sizes} className="object-cover object-left-top" />
        </div>
      )}
    </div>
  );
}
