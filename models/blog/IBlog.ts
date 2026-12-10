export default interface IBlog {
    id: string,
    title: string,
    /** Optional editorial category shown in the post meta, e.g. "Personal experience". */
    category?: string,
    tags: string[],
    cover: string,
    /** Describes the cover for screen readers and share cards. */
    coverAlt?: string,
    /** Caption shown under the cover on the article page. */
    coverCaption?: string,
    /**
     * CSS object-position for the cover's wide crop on the article page, e.g. "center bottom"
     * to keep text printed at the top of a photo out of frame. The file itself is never altered.
     */
    coverPosition?: string,
    /** Pixel size of the cover, so the page reserves its space before it loads. */
    coverSize?: { width: number, height: number },
    createdAt: Date,
    /** Set only when the post was changed after publishing. */
    updatedAt?: Date,
    content?: string,
    /** Shorter title for the browser tab and search results; defaults to `title`. */
    seoTitle?: string,
    /** Title for social share cards; defaults to `title`. */
    shareTitle?: string,
    /** Summary for share cards and search results; defaults to the first paragraph. */
    description?: string,
    /** 1200×630 image for share cards; defaults to `cover`. */
    shareImage?: string,
}
