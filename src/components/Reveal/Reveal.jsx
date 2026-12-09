import useReveal from "../../hooks/useReveal";

// Fades its content up when it enters the viewport. Styles live in index.css.
export default function Reveal({ delay = 0, className = "", children, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal${visible ? " is-visible" : ""} ${className}`.trim()}
      style={delay ? { "--d": `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </div>
  );
}
