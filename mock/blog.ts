import type { IBlog } from "~/models";
import claudeTeamContent from "./blogs/claude-team";
import khmerCodersSiemReapV2Content from "./blogs/khmer-coders-siem-reap-v2";

// createdAt is a calendar date (YYYY-MM-DD, read as UTC midnight); pages format it in UTC.
export const blogs: IBlog[] = [
    {
        id: 'khmer-coders-gathering-siem-reap-v2',
        title: 'More Than a Meetup: What I Learned Volunteering at Khmer Coders Gathering Siem Reap V2',
        seoTitle: 'More Than a Meetup: Volunteering at Khmer Coders Gathering Siem Reap V2',
        category: 'Personal experience',
        tags: ['Khmer Coders', 'Siem Reap', 'Cambodia Tech', 'Volunteering', 'Developer Community'],
        cover: '/image/blog/khmer-coders-siem-reap-v2.webp',
        coverCaption: 'Developers, students, organizers, and technology enthusiasts at Khmer Coders Gathering V2 in Siem Reap.',
        coverSize: { width: 1248, height: 831 },
        coverAlt: 'Group photo of volunteers and participants at Khmer Coders Gathering Siem Reap V2, with the challenge winners holding their prize boards',
        shareTitle: 'More Than a Meetup: What I Learned Volunteering at Khmer Coders Gathering Siem Reap V2',
        description: "My experience volunteering at Khmer Coders Gathering Siem Reap V2, connecting with Cambodia's developer community, and learning the value of collaboration.",
        shareImage: '/image/blog/khmer-coders-siem-reap-v2-share.jpg',
        createdAt: new Date('2026-12-10'),
        content: khmerCodersSiemReapV2Content
    },
    {
        id: 'claude-as-a-team',
        title: 'Claude as a team: how I lead an AI engineering crew',
        tags: ['AI', 'Claude Code', 'Workflow'],
        cover: '/image/blog/claude-as-a-team.webp',
        createdAt: new Date('2026-11-26'),
        content: claudeTeamContent
    }
]
