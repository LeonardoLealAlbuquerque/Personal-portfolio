import Link from 'next/link';

const Footer = () => {
  return (
    <footer className='bg-grid flex justify-center items-center mb-10 text-sm'>
      <div>
        <nav className='mb-8 grid grid-cols-2 gap-y-2sm:grid-cols-3'>
        </nav>
        <div className='flex items-center justify-between gap-4'>
          <div className='font-medium'>
            &copy; {new Date().getFullYear()}{' '}
            <Link href="/">Leonardo Leal</Link>{' '}
          </div>
          <div className='flex gap-4'>
          
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;