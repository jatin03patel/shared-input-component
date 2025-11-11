import "../App.css";


export default function InputField({
  label,
  type = "text",
  name,
  value,
  onChange,
  options = [],
  placeholder,
}) {
  return (
    <div className="input-group">
      <label>{label}</label>

      {/* text, email, password, number */}
      {type !== "textarea" && type !== "checkbox" && type !== "radio" && (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
      )}

      {/* textarea */}
      {type === "textarea" && (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        ></textarea>
      )}

      {/* checkbox */}
      {type === "checkbox" && (
        <input
          type="checkbox"
          name={name}
          checked={value}
          onChange={onChange}
        />
      )}

      {/* radio */}
      {type === "radio" &&
        options.map((opt) => (
          <label key={opt}>
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={onChange}
            />
            {opt}
          </label>
        ))}
    </div>
  );
}
