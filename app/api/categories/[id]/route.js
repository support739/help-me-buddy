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

// GET - Fetch a specific category
export async function GET(request, { params }) {
  try {
    const categoryId = parseInt(params.id);
    const blogData = readBlogData();
    
    if (categoryId < 1 || categoryId > blogData.categories.length) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }

    const category = blogData.categories[categoryId - 1];
    
    return NextResponse.json({
      id: categoryId,
      name: category,
      description: ''
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch category' },
      { status: 500 }
    );
  }
}

// DELETE - Delete a category
export async function DELETE(request, { params }) {
  try {
    const categoryId = parseInt(params.id);
    const blogData = readBlogData();
    
    if (categoryId < 1 || categoryId > blogData.categories.length) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }

    const deletedCategory = blogData.categories[categoryId - 1];
    
    // Remove category from list
    blogData.categories.splice(categoryId - 1, 1);
    
    writeBlogData(blogData);

    return NextResponse.json({
      message: 'Category deleted successfully',
      deleted: deletedCategory
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete category' },
      { status: 500 }
    );
  }
}
