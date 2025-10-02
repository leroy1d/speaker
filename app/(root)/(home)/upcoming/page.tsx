import CallList from '@/components/CallList';

const UpcomingPage = () => {
  return (
    <section className="flex size-full flex-col gap-10 text-white">
      <h1 className="text-3xl font-bold">Upcoming Meeting</h1>

      <CallList type="upcoming" />
     <div>
        <p className="text-center text-sm font-medium text-sky-2">
          Copyright © 2023 The Speaker. All rights reserved. Powered by{' '}
          <a
            href="https://openeddigital.com/"
            target="_blank"
            rel="noreferrer"
            className="text-blue-1 underline"
          >
            Opened Digital
          </a>
        </p>
      </div>
    </section>
  );
};

export default UpcomingPage;
