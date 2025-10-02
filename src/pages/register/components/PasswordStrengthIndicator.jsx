import React from 'react';

const PasswordStrengthIndicator = ({ password }) => {
  const getPasswordStrength = (password) => {
    if (!password) return { score: 0, label: '', color: '' };
    
    let score = 0;
    const checks = {
      length: password?.length >= 8,
      lowercase: /[a-z]/?.test(password),
      uppercase: /[A-Z]/?.test(password),
      number: /\d/?.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/?.test(password)
    };
    
    score = Object.values(checks)?.filter(Boolean)?.length;
    
    if (score <= 2) return { score, label: 'Weak', color: 'bg-red-500' };
    if (score <= 3) return { score, label: 'Fair', color: 'bg-yellow-500' };
    if (score <= 4) return { score, label: 'Good', color: 'bg-blue-500' };
    return { score, label: 'Strong', color: 'bg-green-500' };
  };

  const strength = getPasswordStrength(password);
  
  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted-foreground">Password Strength</span>
        <span className={`text-sm font-medium ${
          strength?.label === 'Weak' ? 'text-red-600' :
          strength?.label === 'Fair' ? 'text-yellow-600' :
          strength?.label === 'Good'? 'text-blue-600' : 'text-green-600'
        }`}>
          {strength?.label}
        </span>
      </div>
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5]?.map((level) => (
          <div
            key={level}
            className={`h-2 flex-1 rounded-full ${
              level <= strength?.score ? strength?.color : 'bg-muted'
            }`}
          />
        ))}
      </div>
      <div className="mt-2 text-xs text-muted-foreground">
        <p>Password should contain:</p>
        <ul className="list-disc list-inside mt-1 space-y-1">
          <li className={password?.length >= 8 ? 'text-green-600' : ''}>At least 8 characters</li>
          <li className={/[a-z]/?.test(password) ? 'text-green-600' : ''}>Lowercase letter</li>
          <li className={/[A-Z]/?.test(password) ? 'text-green-600' : ''}>Uppercase letter</li>
          <li className={/\d/?.test(password) ? 'text-green-600' : ''}>Number</li>
          <li className={/[!@#$%^&*(),.?":{}|<>]/?.test(password) ? 'text-green-600' : ''}>Special character</li>
        </ul>
      </div>
    </div>
  );
};

export default PasswordStrengthIndicator;