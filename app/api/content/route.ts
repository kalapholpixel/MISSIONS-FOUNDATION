import { getSiteContent, setSiteContent, SiteContent } from '@/lib/siteContent';

export async function GET() {
  try {
    const content = getSiteContent();
    return Response.json(content);
  } catch (error) {
    console.error('Error getting content:', error);
    return Response.json(
      { error: 'Failed to get content' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const content: SiteContent = await request.json();
    setSiteContent(content);
    return Response.json({ success: true, content });
  } catch (error) {
    console.error('Error updating content:', error);
    return Response.json(
      { error: 'Failed to update content' },
      { status: 500 }
    );
  }
}
