import React from "react";

type Props = {
  name: string;
  application: string;
  email: string;
  phone: string;
  linkedin: string;
  children: React.ReactNode;
};

const Personalnfo = ({
  name,
  application,
  email,
  phone,
  linkedin,
  children,
}: Props) => {
  return (
    <section>
      <p className="font-semibold">{name}</p>
      <p className="text-sm">{application}</p>
      <p className="text-sm">{email}</p>
      <p className="text-sm">{phone}</p>
      <p className="text-sm">{linkedin}</p>
      <span className="text-sm">{children}</span>
    </section>
  );
};

export default Personalnfo;
