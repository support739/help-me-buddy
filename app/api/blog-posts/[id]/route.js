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

// GET - Fetch a specific blog post by ID
export async function GET(request, { params }) {
  try {
    const postId = parseInt(params.id);
    const blogData = readBlogData();
    
    const post = blogData.posts.find(p => p.id === postId);
    
    if (!post) {
      return NextResponse.json(
        { error: 'Blog post not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch blog post' },
      { status: 500 }
    );
  }
}

// PUT - Update a blog post
export async function PUT(request, { params }) {
  try {
    const postId = parseInt(params.id);
    const blogData = readBlogData();
    
    const postIndex = blogData.posts.findIndex(p => p.id === postId);
    
    if (postIndex === -1) {
      return NextResponse.json(
        { error: 'Blog post not found' },
        { status: 404 }
      );
    }

    const updatedPost = await request.json();
    
    // Validate required fields
    if (!updatedPost.title || !updatedPost.category || !updatedPost.excerpt || !updatedPost.author) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Update post while preserving ID
    blogData.posts[postIndex] = {
      ...updatedPost,
      id: postId
    };
    
    writeBlogData(blogData);

    return NextResponse.json(blogData.posts[postIndex]);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update blog post' },
      { status: 500 }
    );
  }
}

// DELETE - Delete a blog post
export async function DELETE(request, { params }) {
  try {
    const postId = parseInt(params.id);
    const blogData = readBlogData();
    
    const index = blogData.posts.findIndex(p => p.id === postId);
    
    if (index === -1) {
      return NextResponse.json(
        { error: 'Blog post not found' },
        { status: 404 }
      );
    }

    blogData.posts.splice(index, 1);
    writeBlogData(blogData);

    return NextResponse.json({ message: 'Blog post deleted successfully' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete blog post' },
      { status: 500 }
    );
  }
}
