export interface ChatAuthor {
    id: string;
    name: string;
    profilePhotoUrl: string | null;
}
export interface ChatMessageResponse {
    id: string;
    channelId: string;
    author: ChatAuthor;
    body: string | null;
    createdAt: Date;
    editedAt: Date | null;
    deletedAt: Date | null;
}
export interface ChatChannelSummary {
    id: string;
    type: 'COMPANY' | 'PROJECT';
    name: string;
    project: {
        id: string;
        name: string;
    } | null;
    lastMessage: ChatMessageResponse | null;
    unreadCount: number;
    lastReadAt: Date | null;
}
