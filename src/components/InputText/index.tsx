type InputTextProps = {
  labelText?: string;
} & React.ComponentProps<"input">;

export function InputText({ labelText = "", ...props }: InputTextProps) {
  return (
    <div>
      <label>{labelText}</label>
      <input {...props} />
    </div>
  );
}
