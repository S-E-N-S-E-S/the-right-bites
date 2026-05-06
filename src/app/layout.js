import './globals.css';
import { UserProvider } from '@/context/UserContext';
import ClientLayout from './ClientLayout';

export const metadata = {
  title: 'The Right Bites — Build Healthier Eating Habits',
  description: 'A smart solution that helps you make better food choices, build healthier eating habits with personalized meal plans, streak tracking, and fun food discovery.',
  keywords: 'healthy eating, meal plan, diet, nutrition, food habits, weight loss, weight gain',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <UserProvider>
          <ClientLayout>{children}</ClientLayout>
        </UserProvider>
      </body>
    </html>
  );
}
