import { ReactNode } from 'react';

const AuthProvider = ({ children }: { children: ReactNode }) => {
  console.log('AuthProvider');
  console.log('hey', process.env.HEY);
  return <div>{children}</div>;
};

export default AuthProvider;
