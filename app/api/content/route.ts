import { readFile, writeFile } from 'fs/promises'
import { join } from 'path'
import { NextRequest, NextResponse } from 'next/server'

const contentPath = join(process.cwd(), 'data', 'content.json')

async function readContent() {
  try {
    const data = await readFile(contentPath, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    console.error('Error reading content:', error)
    throw error
  }
}

async function writeContent(data: any) {
  try {
    await writeFile(contentPath, JSON.stringify(data, null, 2), 'utf-8')
  } catch (error) {
    console.error('Error writing content:', error)
    throw error
  }
}

export async function GET() {
  try {
    const content = await readContent()
    return NextResponse.json(content)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to read content' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const currentContent = await readContent()

    // Merge the updates with existing content
    const updatedContent = {
      ...currentContent,
      ...body,
    }

    await writeContent(updatedContent)

    return NextResponse.json({
      success: true,
      message: 'Content updated successfully',
      data: updatedContent,
    })
  } catch (error) {
    console.error('Error updating content:', error)
    return NextResponse.json(
      { error: 'Failed to update content' },
      { status: 500 }
    )
  }
}
