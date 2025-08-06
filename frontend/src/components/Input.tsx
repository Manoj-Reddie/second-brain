interface InputProps {
  placeholder: string;
  reference?: any;
}

export function Input({ placeholder, reference }: InputProps) {
  return (
    // @ts-ignore
    <div>
      {/*  @ts-ignore */}
      <input
        ref={reference}
        placeholder={placeholder}
        type={"text"}
        className="px-4 py-2 border rounded m-2"
      >
        {/*  @ts-ignore */}
      </input>
      {/*  @ts-ignore */}
    </div>
  );
}
