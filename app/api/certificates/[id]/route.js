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

// GET - Fetch a specific certificate by ID
export async function GET(request, { params }) {
  try {
    const certificateId = params.id;
    const certificates = readCertificates();
    
    const certificate = certificates.find(cert => cert.certificateId === certificateId);
    
    if (!certificate) {
      return NextResponse.json(
        { error: 'Certificate not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(certificate);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch certificate' },
      { status: 500 }
    );
  }
}

// PUT - Update a certificate
export async function PUT(request, { params }) {
  try {
    const certificateId = params.id;
    const updatedData = await request.json();
    const certificates = readCertificates();

    const index = certificates.findIndex(cert => cert.certificateId === certificateId);

    if (index === -1) {
      return NextResponse.json(
        { error: 'Certificate not found' },
        { status: 404 }
      );
    }

    // Update the certificate while keeping the original certificateId
    certificates[index] = {
      ...certificates[index],
      ...updatedData,
      certificateId: certificateId // Ensure ID doesn't change
    };

    writeCertificates(certificates);

    return NextResponse.json({
      message: 'Certificate updated successfully',
      certificate: certificates[index]
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update certificate' },
      { status: 500 }
    );
  }
}

// DELETE - Delete a certificate
export async function DELETE(request, { params }) {
  try {
    const certificateId = params.id;
    const certificates = readCertificates();
    
    const index = certificates.findIndex(cert => cert.certificateId === certificateId);
    
    if (index === -1) {
      return NextResponse.json(
        { error: 'Certificate not found' },
        { status: 404 }
      );
    }

    certificates.splice(index, 1);
    writeCertificates(certificates);

    return NextResponse.json({ message: 'Certificate deleted successfully' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete certificate' },
      { status: 500 }
    );
  }
}
