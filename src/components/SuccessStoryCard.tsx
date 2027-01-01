import { Link } from 'react-router-dom';
import { mediaUrl } from '@/lib/api';
import { useI18n } from '@/lib/i18n';
import type { SuccessStory } from '@/types/content';
import { cn } from '@/utils/cn';
import { Img } from './ui/Img';

export function SuccessStoryCard({ story, full }: { story: SuccessStory; full?: boolean }) {
  const { t, pickL } = useI18n();
  const text = pickL(story, 'story');
  const course = story.course ? pickL(story.course, 'course_name') : null;
  const photo = mediaUrl(story.photo_path);
  return (
    <figure className="card flex h-full flex-col p-6">
      <svg aria-hidden viewBox="0 0 32 24" className="mb-4 h-6 w-8 shrink-0 text-trace/50" fill="currentColor"><path d="M0 24V13C0 5 4 1 12 0v5c-4 1-6 3-6 7h6v12zM18 24V13c0-8 4-12 12-13v5c-4 1-6 3-6 7h6v12z" /></svg>
      {text.text && (
        <blockquote className={cn('flex-1 text-[16.5px] text-ink-soft', !full && 'line-clamp-6', 'whitespace-pre-line')} lang={text.lang}>
          {text.text}
        </blockquote>
      )}
      <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        {photo ? <Img src={photo} alt="" wrapperClassName="h-12 w-12 shrink-0 rounded-full" />
          : <span aria-hidden className="h-12 w-12 shrink-0 rounded-full bg-board-2 ring-2 ring-trace/40" />}
        <span className="min-w-0">
          <span className="block font-semibold text-ink">{story.student_name}</span>
          {course && story.course && (
            <span className="block text-[14px] text-ink-muted">
              {t.stories.course}: <Link to={`/courses/${story.course.slug}`} className="text-trace-dark hover:underline" lang={course.lang}>{course.text}</Link>
            </span>
          )}
        </span>
      </figcaption>
    </figure>
  );
}
