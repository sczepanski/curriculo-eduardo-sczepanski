import type React from "react";

type Props = {
  title: string;
  location: string;
  info: string;
  children: React.ReactNode;
};

const Section = ({ title, location, info, children }: Props) => {
  return (
    <section className="flex flex-col">
      <p className="font-semibold text-sm">{title}</p>
      <p className="text-xs">{location}</p>
      <p className="text-xs">{info}</p>
      <span className="text-xs ml-8">{children}</span>
    </section>
  );
};

export default Section;
