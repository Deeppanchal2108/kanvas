
export function formatRelativeDate(date: string | number) {
    const now = Date.now()
    const then = new Date(date).getTime()

    const diffSeconds = Math.floor((now - then) / 1000)

    if (diffSeconds < 60) return 'just now'
    if (diffSeconds < 3600)
        return `${Math.floor(diffSeconds / 60)} min ago`
    if (diffSeconds < 86400)
        return `${Math.floor(diffSeconds / 3600)} hours ago`
    if (diffSeconds < 172800) return 'yesterday'

    return new Date(date).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
}
