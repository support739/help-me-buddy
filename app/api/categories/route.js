import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const blogFilePath = path.join(process.cwd(), 'data', 'blog.json');

// Helper function to read blog data
function readBlogData() {
  try {
    const fileContents = fs.readFileSync(blogFilePath, 'utf8');
    return JSON.parse(fileContents);
  } catch (error) {
    return { categories: [], posts: [] };
  }
}

// Helper function to write blog data
function writeBlogData(data) {
  fs.writeFileSync(blogFilePath, JSON.stringify(data, null, 2));
}

// GET - Fetch all categories
export async function GET(request) {
  try {
    const blogData = readBlogData();
    
    // Transform categories array to objects with id and name
    const categoriesWithIds = blogData.categories.map((cat, index) => ({
      id: index + 1,
      name: cat,
      description: ''
    }));
    
    return NextResponse.json(categoriesWithIds);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

// POST - Create a new category
export async function POST(request) {
  try {
    const { name, description } = await request.json();
    
    // Validate required fields
    if (!name || name.trim().length === 0) {
      return NextResponse.json(
        { error: 'Category name is required' },
        { status: 400 }
      );
    }

    const blogData = readBlogData();
    
    // Check if category already exists
    if (blogData.categories.includes(name)) {
      return NextResponse.json(
        { error: 'Category already exists' },
        { status: 409 }
      );
    }

    // Add new category
    blogData.categories.push(name);
    writeBlogData(blogData);

    return NextResponse.json({
      id: blogData.categories.length,
      name,
      description: description || ''
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create category' },
      { status: 500 }
    );
  }
}
