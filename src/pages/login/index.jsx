import React from 'react';
import { Helmet } from 'react-helmet';
import LoginForm from './components/LoginForm';
import LoginBackground from './components/LoginBackground';

const LoginPage = () => {
  return (
    <>
      <Helmet>
        <title>Login - TechTop | Educational Community Platform</title>
        <meta name="description" content="Sign in to your TechTop account and connect with educators, students, and parents in our educational community." />
        <meta name="keywords" content="login, sign in, education, teachers, students, community" />
      </Helmet>

      <div className="min-h-screen bg-background flex">
        {/* Left Side - Login Form */}
        <div className="flex-1 lg:w-1/2 flex items-center justify-center p-4 lg:p-8">
          <div className="w-full max-w-md">
            <LoginForm />
          </div>
        </div>

        {/* Right Side - Background/Branding */}
        <LoginBackground />
      </div>
    </>
  );
};

export default LoginPage;