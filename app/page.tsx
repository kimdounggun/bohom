import { redirect } from 'next/navigation'

export default function Home() {
  // 기본 페이지는 샘플 프로필로 리다이렉트
  // 한글 슬러그를 URL 인코딩하여 리다이렉트
  const defaultSlug = '이민성'
  redirect('/' + encodeURIComponent(defaultSlug))
}
