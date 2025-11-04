import { useState } from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { ContentArea } from '@/components/ContentArea';
import { RoleSelector } from '@/components/RoleSelector';

const Index = () => {
  const [currentUser, setCurrentUser] = useState<{ role: string; name: string } | null>(null);
  const [activeSection, setActiveSection] = useState('dashboard');

  const handleRoleSelect = (role: string, name: string) => {
    console.log('Role selected:', role, name);
    setCurrentUser({ role, name });
    setActiveSection('dashboard');
  };

  const handleLogout = () => {
    console.log('Logging out, returning to role selector');
    setCurrentUser(null);
    setActiveSection('dashboard');
  };

  if (!currentUser) {
    return <RoleSelector onRoleSelect={handleRoleSelect} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header userRole={currentUser.role} userName={currentUser.name} onLogout={handleLogout} />
      <div className="flex h-[calc(100vh-80px)]">
        <Sidebar 
          activeSection={activeSection} 
          userRole={currentUser.role} 
          onSectionChange={setActiveSection} 
        />
        <main className="flex-1 overflow-auto">
          <div className="p-8">
            <ContentArea activeSection={activeSection} userRole={currentUser.role} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
