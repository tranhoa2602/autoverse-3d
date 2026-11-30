import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container empty">
      <h1>Không tìm thấy trang</h1>
      <Link href="/cars" className="btn">Về danh sách xe</Link>
    </div>
  );
}
