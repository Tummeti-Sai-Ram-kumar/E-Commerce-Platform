import type { FC, ReactElement } from "react";

import styles from "./Button.module.css";

interface ButtonProps {
  name: string;
  disabled?: boolean;
  className?: string;
  onclick?: () => void;
}

interface InnerButtonProps extends Omit<ButtonProps, "item"> {
  onclick?: () => void;
}

const InnerButton: FC<InnerButtonProps> = ({ name, className, disabled = false, onclick }) => {
  return (
    <button type="button" className={`${styles.button} ${className ?? ""}`} disabled={disabled} onClick={onclick}>
      {name}
    </button>
  );
};

export const Button: FC<ButtonProps> = ({ name, className, disabled = false, onclick }): ReactElement => {
  return <InnerButton name={name} className={className} disabled={disabled} onclick={onclick} />;
};
