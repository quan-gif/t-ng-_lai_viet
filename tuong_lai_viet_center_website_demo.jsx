import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-blue-600">Tương Lai Việt</h1>
        <div className="space-x-6 hidden md:block">
          <a href="#about" className="hover:text-blue-600">Giới thiệu</a>
          <a href="#courses" className="hover:text-blue-600">Khoá học</a>
          <a href="#teachers" className="hover:text-blue-600">Giảng viên</a>
          <a href="#contact" className="hover:text-blue-600">Liên hệ</a>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">Đăng ký học</Button>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Luyện Thi Hiệu Quả – Vững Bước Tương Lai
        </motion.h2>
        <p className="text-lg max-w-2xl mx-auto mb-8 text-gray-600">
          Trung tâm Tương Lai Việt giúp học sinh đạt thành tích cao trong các kỳ thi quan trọng với phương pháp học hiện đại và đội ngũ giảng viên chất lượng.
        </p>
        <div className="space-x-4">
          <Button className="bg-blue-600 hover:bg-blue-700">Tìm hiểu ngay</Button>
          <Button variant="outline">Xem khoá học</Button>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-semibold text-center mb-10">Về chúng tôi</h3>
        <p className="text-center max-w-3xl mx-auto text-gray-600">
          Tương Lai Việt là trung tâm luyện thi uy tín với nhiều năm kinh nghiệm, giúp hàng nghìn học sinh đạt điểm cao trong các kỳ thi THPT và đại học.
        </p>
      </section>

      {/* Courses */}
      <section id="courses" className="py-16 bg-blue-50">
        <h3 className="text-3xl font-semibold text-center mb-10">Khoá học nổi bật</h3>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
          {["Toán", "Tiếng Anh", "Vật Lý"].map((course, i) => (
            <Card key={i} className="rounded-2xl shadow-md">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold mb-2">{course}</h4>
                <p className="text-gray-600 mb-4">Lộ trình học bài bản, bám sát đề thi.</p>
                <Button variant="outline">Xem chi tiết</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Teachers */}
      <section id="teachers" className="py-16 max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-semibold text-center mb-10">Đội ngũ giảng viên</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {["Thầy A", "Cô B", "Thầy C"].map((teacher, i) => (
            <Card key={i} className="rounded-2xl shadow-md text-center">
              <CardContent className="p-6">
                <div className="w-20 h-20 bg-blue-200 rounded-full mx-auto mb-4" />
                <h4 className="font-semibold">{teacher}</h4>
                <p className="text-gray-600 text-sm">Giảng viên giàu kinh nghiệm</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600 text-white text-center">
        <h3 className="text-3xl font-bold mb-4">Sẵn sàng bứt phá điểm số?</h3>
        <p className="mb-6">Đăng ký ngay để nhận tư vấn miễn phí</p>
        <Button className="bg-white text-blue-600 hover:bg-gray-100">Đăng ký ngay</Button>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-10 text-center text-gray-500">
        <p>© 2026 Trung tâm Tương Lai Việt</p>
        <p>Liên hệ: 0123 456 789 | email@example.com</p>
      </footer>
    </div>
  );
}
