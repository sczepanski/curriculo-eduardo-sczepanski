import React from "react";

type Props = {
  name: string;
  application: string;
  email: string;
  phone: string;
  children: React.ReactNode;
};

const Header = ({ name, application, email, phone, children }: Props) => {
  return (
    <section>
      <p className="font-semibold">{name}</p>
      <p className="text-xs">{application}</p>
      <p className="text-xs">{email}</p>
      <p className="text-xs">{phone}</p>
      <span className="text-xs">{children}</span>
    </section>
  );
};

export default Header;
