import { useEffect, useState } from "react";

// Prevents the full-page reload of a plain <form> and shows a short thank-you note.
export default function useFormSent(duration = 5000) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => setSent(false), duration);
    return () => clearTimeout(t);
  }, [sent, duration]);

  const onSubmit = (e) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSent(true);
  };

  return { sent, onSubmit };
}
