'use client'

import { useRouter } from 'next/navigation'
import { HiOutlineTrash } from 'react-icons/hi'

export default function RemoveBtn({ id }: { id: string }) {
  const router = useRouter()

  async function removeTopic() {
    const confirmed = confirm(`Are you sure to delete the topic of ${id}?`)

    if (confirmed) {
      try {
        // DELETE 요청으로 토픽 삭제
        const res = await fetch(`/api/topics?id=${id}`, {
          method: 'DELETE',
        })

        if (res.ok) {
          // 삭제 성공 시 페이지 새로고침
          router.refresh()
        } else {
          console.error('Failed to delete topic')
        }
      } catch (error) {
        console.error('Error during topic deletion:', error)
      }
    }
  }

  return (
    <button className="text-red-400" onClick={removeTopic}>
      <HiOutlineTrash size={24} />
    </button>
  )
}
