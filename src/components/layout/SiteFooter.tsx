import Link from "next/link"

export function SiteFooter() {
	return (
		<footer className="border-t bg-card">
			<div className="container flex flex-col gap-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
				<p className="max-w-xl">
					Hướng Nghiệp là công cụ hỗ trợ định hướng chọn ngành. Kết quả mang
					tính tham khảo, không phải quyết định thay bạn.
				</p>
				<div className="flex gap-4">
					<Link href="/gioi-thieu" className="hover:text-foreground">Giới thiệu</Link>
					<Link href="/danh-gia" className="hover:text-foreground">Làm đánh giá</Link>
					<Link href="/nganh-hoc" className="hover:text-foreground">Khám phá ngành</Link>
				</div>
			</div>
		</footer>
	)
}
