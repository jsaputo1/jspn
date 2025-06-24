export function timeAgo(dateString: string) {
    const now = new Date()
    const date = new Date(dateString)
    const diffMs = now.getTime() - date.getTime()
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60))
    if (diffHrs < 1) {
        const diffMins = Math.floor(diffMs / (1000 * 60))
        return `${diffMins}m ago`
    }
    return `${diffHrs}h ago`
}