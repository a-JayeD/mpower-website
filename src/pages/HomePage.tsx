import { Link } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';
import { mediaUrl } from '@/lib/api';
import { useData } from '@/hooks/useData';
import { useSeo } from '@/hooks/useSeo';
import { useSettings } from '@/hooks/useSettings';
import { listCourses } from '@/services/courses';
import { listFaqs, listInstructors, listStories } from '@/services/content';
import { listUpdates } from '@/services/updates';
import { listAlbums, listPracticePhotos } from '@/services/gallery';
import { telHref, whatsappHref } from '@/utils/contact';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { CardsSkeleton, EmptyBlock, ErrorBlock } from '@/components/ui/Feedback';
import { Scope } from '@/components/decor/Scope';
import { WhyIcon } from '@/components/home/WhyIcon';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/ui/Icon';
import { HomeHero } from '@/components/home/HomeHero';
import { FactsStrip } from '@/components/home/FactsStrip';
import { CourseCard } from '@/components/CourseCard';
import { InstructorCard } from '@/components/InstructorCard';
import { UpdateCard } from '@/components/UpdateCard';
import { AlbumCard } from '@/components/AlbumCard';
import { SuccessStoryCard } from '@/components/SuccessStoryCard';
import { FAQAccordion } from '@/components/FAQAccordion';

export default function HomePage() {
  const { t, pickL } = useI18n();
  const s = useSettings();
  useSeo({});

  const courses = useData('courses', () => listCourses());
  const photos = useData('home:photos', () => listPracticePhotos(6));
  const instructors = useData('home:instructors', () => listInstructors(3));
  const updates = useData('home:updates', () => listUpdates({ limit: 3 }));
  const albums = useData('home:albums', () => listAlbums(4));
  const stories = useData('home:stories', () => listStories(3));
  const faqs = useData('home:faqs', () => listFaqs(5));

  return (
    <>
      <HomeHero courses={courses.data} />
      <FactsStrip courses={courses.data} />

      <Section id="why" title={t.why.title} intro={t.why.intro}>
        <Reveal as="ul" className="grid gap-5 sm:grid-cols-2">
          {t.why.items.map((w, i) => (
            <li key={w.title} className="why-item card flex flex-col gap-4 p-6 md:flex-row md:gap-5">
              <WhyIcon index={i} />
              <div>
                <h3 className="text-[1.25rem] font-semibold">{w.title}</h3>
                <p className="mt-1.5 text-ink-soft">{w.body}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </Section>

      <Section id="courses" tone="white" title={t.courses.homeTitle} intro={t.courses.intro} action={{ to: '/courses', label: t.courses.all }}>
        {courses.error ? <ErrorBlock onRetry={courses.retry} />
          : !courses.data ? <CardsSkeleton className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" />
          : courses.data.length === 0 ? <EmptyBlock>{t.courses.empty}</EmptyBlock>
          : (
            <Reveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.data.slice(0, 6).map((c) => <CourseCard key={c.id} course={c} />)}
            </Reveal>
          )}
      </Section>

      <Section id="practice" title={t.practice.title} intro={t.practice.body} action={{ to: '/gallery', label: t.practice.link }}>
        {photos.data && photos.data.length > 0 ? (
          <Reveal as="ul" className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {photos.data.map((p, i) => {
              const cap = pickL(p, 'caption');
              // A full set of six gets one large photo; phones keep the small, light thumbnail.
              const large = i === 0 && photos.data!.length === 6;
              return (
                <li key={p.id} className={large ? 'md:col-span-2 md:row-span-2' : undefined}>
                  <Link to={`/gallery/${p.album.slug}`} className="group block h-full overflow-hidden rounded-xl bg-board/10 shadow-card">
                    <picture>
                    {large && <source media="(min-width: 768px)" srcSet={mediaUrl(p.image_path) ?? undefined} />}
                    <img src={mediaUrl(p.thumb_path) ?? ''} alt={cap.text || pickL(p.album, 'title').text} loading="lazy" decoding="async"
                      className={cn('zoom aspect-[4/3] w-full object-cover', large && 'md:aspect-auto md:h-full')} />
                    </picture>
                  </Link>
                </li>
              );
            })}
          </Reveal>
        ) : photos.data ? <EmptyBlock>{t.practice.empty}</EmptyBlock> : null}
      </Section>

      {(instructors.data?.length ?? 0) > 0 && (
        <Section id="instructors" tone="white" title={t.instructors.homeTitle} intro={t.instructors.intro} action={{ to: '/instructors', label: t.instructors.all }}>
          <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {instructors.data!.map((i) => <InstructorCard key={i.id} instructor={i} />)}
          </Reveal>
        </Section>
      )}

      {(updates.data?.rows.length ?? 0) > 0 && (
        <Section id="updates" title={t.updates.homeTitle} action={{ to: '/updates', label: t.updates.all }}>
          <Reveal className="grid gap-6 md:grid-cols-3">
            {updates.data!.rows.map((u) => <UpdateCard key={u.id} update={u} />)}
          </Reveal>
        </Section>
      )}

      {(albums.data?.length ?? 0) > 0 && (
        <Section id="gallery" tone="white" title={t.gallery.homeTitle} action={{ to: '/gallery', label: t.gallery.all }}>
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {albums.data!.map((a) => <AlbumCard key={a.id} album={a} />)}
          </Reveal>
        </Section>
      )}

      {(stories.data?.length ?? 0) > 0 && (
        <Section id="stories" title={t.stories.homeTitle} intro={t.stories.intro} action={{ to: '/success-stories', label: t.stories.all }}>
          <Reveal className="grid gap-6 md:grid-cols-3">
            {stories.data!.map((st) => <SuccessStoryCard key={st.id} story={st} />)}
          </Reveal>
        </Section>
      )}

      {(faqs.data?.length ?? 0) > 0 && (
        <Section id="faq" tone="white" title={t.faq.homeTitle} intro={t.faq.intro} action={{ to: '/faq', label: t.faq.all }}>
          <div className="max-w-3xl"><FAQAccordion faqs={faqs.data!} /></div>
        </Section>
      )}

      <Section id="contact" tone="dark" title={t.cta.title} intro={t.cta.body}
        decor={<Scope className="absolute right-0 top-1/2 hidden w-[22rem] -translate-y-1/2 rounded-xl border border-board-line shadow-lift lg:block" />}>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:pr-[24rem]">
          {s?.phone && <a href={telHref(s.phone)} className="btn btn-primary text-[17px]"><Icon name="phone" />{t.common.call} <span className="tabular-nums">{s.phone}</span></a>}
          {s?.whatsapp && <a href={whatsappHref(s.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp text-[17px]"><Icon name="whatsapp" />{t.common.whatsapp}</a>}
          <Link to="/contact" className="btn btn-ghost-dark text-[17px]"><Icon name="mail" />{t.common.sendMessage}</Link>
        </div>
        {pickL(s, 'address').text && (
          <p className="mt-6 flex items-start lg:pr-[24rem] gap-2 text-white/75" lang={pickL(s, 'address').lang}>
            <Icon name="pin" className="mt-1 h-5 w-5 shrink-0 text-trace-bright" />
            <span className="whitespace-pre-line">{pickL(s, 'address').text}</span>
          </p>
        )}
      </Section>
    </>
  );
}
