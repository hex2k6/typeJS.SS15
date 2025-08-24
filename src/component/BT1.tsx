import React, { useState } from "react";

const EmailForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(`{ email: '${email}' }`);
  };

  return (
    <div>
      <h2>Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Email </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>

      <p>{result}</p>
    </div>
  );
};

export default EmailForm;
