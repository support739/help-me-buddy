import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const certificatesFilePath = path.join(process.cwd(), 'data', 'certificates.json');

// Helper function to read certificates from file
function readCertificates() {
  try {
    const fileContents = fs.readFileSync(certificatesFilePath, 'utf8');
    return JSON.parse(fileContents);
  } catch (error) {
    return [];
  }
}

// Helper function to write certificates to file
function writeCertificates(certificates) {
  fs.writeFileSync(certificatesFilePath, JSON.stringify(certificates, null, 2));
}

// GET - Fetch all certificates
export async function GET(request) {
  try {
    const certificates = readCertificates();
    return NextResponse.json(certificates);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch certificates' },
      { status: 500 }
    );
  }
}

// POST - Create a new certificate
export async function POST(request) {
  try {
    const newCertificate = await request.json();
    
    // Validate required fields
    if (!newCertificate.certificateId || !newCertificate.recipientName || !newCertificate.courseName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const certificates = readCertificates();

    // Add timestamp
    newCertificate.createdAt = new Date().toISOString();
    
    certificates.push(newCertificate);
    writeCertificates(certificates);

    return NextResponse.json(newCertificate, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create certificate' },
      { status: 500 }
    );
  }
}
