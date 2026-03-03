import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const blogFilePath = path.join(process.cwd(), 'data', 'blog.json');

// Helper function to read blog data from file
function readBlogData() {
  try {
    const fileContents = fs.readFileSync(blogFilePath, 'utf8');
    return JSON.parse(fileContents);
  } catch (error) {
    return { categories: [], posts: [] };
  }
}

// Helper function to write blog data to file
function writeBlogData(data) {
  fs.writeFileSync(blogFilePath, JSON.stringify(data, null, 2));
}

// GET - Fetch all blog posts
export async function GET(request) {
  try {
    const blogData = readBlogData();
    return NextResponse.json(blogData.posts);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch blog posts' },
      { status: 500 }
    );
  }
}

// POST - Create a new blog post
export async function POST(request) {
  try {
    const newPost = await request.json();
    
    // Validate required fields
    if (!newPost.title || !newPost.category || !newPost.excerpt || !newPost.author) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const blogData = readBlogData();
    
    // Generate new ID (highest ID + 1)
    const highestId = blogData.posts.length > 0 
      ? Math.max(...blogData.posts.map(p => p.id)) 
      : 0;
    
    newPost.id = highestId + 1;
    
    blogData.posts.unshift(newPost);
    writeBlogData(blogData);

    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create blog post' },
      { status: 500 }
    );
  }
}
