import type { Metadata } from "next";
import Link from "next/link";
import { ALL_LESSONS, getLesson } from "@/lib/course";
import { LessonScreen } from "@/components/learn/LessonScreen";

export function generateStaticParams() {
  return ALL_LESSONS.map((l) => ({ lessonId: l.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}): Promise<Metadata> {
  const { lessonId } = await params;
  const lesson = getLesson(lessonId);
  if (!lesson) return { title: "Lesson not found · CCA Prep" };
  return {
    title: `${lesson.title} · CCA Prep`,
    description: lesson.summary,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = getLesson(lessonId);

  if (!lesson) {
    return (
      <div className="card mx-auto max-w-2xl p-10 text-center">
        <p className="text-ink-600">That lesson does not exist.</p>
        <Link href="/learn" className="btn-primary mt-4">
          Back to the course
        </Link>
      </div>
    );
  }

  return <LessonScreen lesson={lesson} />;
}
