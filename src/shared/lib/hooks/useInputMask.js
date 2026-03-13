import { useEffect, useRef } from "react";
import IMask from "imask";

export function useInputMask(maskPattern, options = {}) {
  const inputRef = useRef(null);
  const maskRef = useRef(null);
  const optionsRef = useRef(options);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    if (!inputRef.current || !maskPattern) {
      if (maskRef.current) {
        maskRef.current.destroy();
        maskRef.current = null;
      }
      return;
    }

    maskRef.current = IMask(inputRef.current, {
      mask: maskPattern,
      ...optionsRef.current,
    });

    return () => {
      if (maskRef.current) {
        maskRef.current.destroy();
        maskRef.current = null;
      }
    };
  }, [maskPattern]);

  return inputRef;
}
