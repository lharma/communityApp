import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth/server';
// import LandingPage from './landingpage';

export const dynamic = 'force-dynamic';

const Page = async () => {
//   const { data: session } = await auth.getSession();
// console.log("session",session)
//   if (!session?.user) {
//     redirect('/landingpage');
//   }

//   redirect('/dashboard');
 return(
  redirect('/landingpage')
 )
};

export default Page;