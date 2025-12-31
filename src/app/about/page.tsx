import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "運営者情報 | 本当に貯まる家計簿",
  description: "本当に貯まる家計簿の運営者情報について",
};

export default function About() {
  return (
    <div className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          運営者情報
        </h1>

        <div className="bg-gray-50 rounded-xl p-8">
          <table className="w-full">
            <tbody className="divide-y divide-gray-200">
              <tr>
                <th className="py-4 pr-4 text-left text-gray-600 font-medium w-1/3">
                  運営者名
                </th>
                <td className="py-4 text-gray-900">佐藤博亮</td>
              </tr>
              <tr>
                <th className="py-4 pr-4 text-left text-gray-600 font-medium">
                  代表者名
                </th>
                <td className="py-4 text-gray-900">佐藤博亮</td>
              </tr>
              <tr>
                <th className="py-4 pr-4 text-left text-gray-600 font-medium">
                  所在地
                </th>
                <td className="py-4 text-gray-900">神奈川県</td>
              </tr>
              <tr>
                <th className="py-4 pr-4 text-left text-gray-600 font-medium">
                  お問い合わせ
                </th>
                <td className="py-4">
                  <a
                    href="mailto:japandeveloper92@gmail.com"
                    className="text-primary hover:underline"
                  >
                    japandeveloper92@gmail.com
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            本当に貯まる家計簿について
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            「本当に貯まる家計簿」は、シンプルで使いやすい家計管理アプリです。複雑な機能を排除し、本当に必要な機能だけに絞ることで、誰でも続けられる家計簿を目指しています。
          </p>
          <p className="text-gray-600 leading-relaxed">
            私たちは、「続けられること」こそが家計管理の成功の鍵だと考えています。だからこそ、毎日使いたくなるシンプルで美しいデザインと、直感的な操作性を追求しました。
          </p>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/privacy"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            プライバシーポリシー
          </Link>
          <Link
            href="/terms"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            利用規約
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
          >
            お問い合わせ
          </Link>
        </div>
      </div>
    </div>
  );
}
