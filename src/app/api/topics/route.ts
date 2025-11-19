import connectMongoDB from '@/libs/mongodb'
import Topic from '@/models/topic'
import { NextRequest, NextResponse } from 'next/server'

// POST (Create) Handler
export async function POST(request: NextRequest) {
  try {
    const { title, description } = await request.json()

    // 제목과 설명이 모두 있는지 확인 (유효성 검사)
    if (!title || !description) {
      return NextResponse.json(
        { message: 'Title and description are required' },
        { status: 400 }
      )
    }

    await connectMongoDB()
    await Topic.create({ title, description }) // 새 토픽 생성
    return NextResponse.json({ message: 'Topic created' }, { status: 201 })
  } catch (error) {
    console.error('Error in POST /api/topics:', error)
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    )
  }
}

// GET (Read All) Handler
export async function GET() {
  try {
    await connectMongoDB()
    const topics = await Topic.find() // 모든 토픽 조회
    return NextResponse.json({ topics })
  } catch (error) {
    console.error('Error in GET /api/topics:', error)
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    )
  }
}

// DELETE Handler
export async function DELETE(request: NextRequest) {
  try {
    // 쿼리 파라미터에서 'id' 값 가져오기
    const id = request.nextUrl.searchParams.get('id')

    if (!id) {
      return NextResponse.json({ message: 'ID is required' }, { status: 400 })
    }

    await connectMongoDB()
    // ID를 이용해 토픽을 찾아 삭제
    const deletedTopic = await Topic.findByIdAndDelete(id)

    if (!deletedTopic) {
      return NextResponse.json({ message: 'Topic not found' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Topic deleted' }, { status: 200 })
  } catch (error) {
    console.error('Error in DELETE /api/topics:', error)
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    )
  }
}
