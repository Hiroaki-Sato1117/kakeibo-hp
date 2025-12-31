import { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー | 本当に貯まる家計簿",
  description: "本当に貯まる家計簿のプライバシーポリシーについて",
};

export default function PrivacyPolicy() {
  return (
    <div className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          プライバシーポリシー
        </h1>

        <div className="prose prose-gray max-w-none">
          <p className="text-gray-600 mb-8">
            佐藤博亮（以下「当方」といいます）は、本当に貯まる家計簿（以下「本アプリ」といいます）における、ユーザーの個人情報の取扱いについて、以下のとおりプライバシーポリシー（以下「本ポリシー」といいます）を定めます。
          </p>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第1条（収集する情報）
            </h2>
            <p className="text-gray-600 mb-4">
              当方は、本アプリの提供にあたり、以下の情報を収集することがあります。
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>家計簿データ（収入、支出、カテゴリ、メモ等の記録情報）</li>
              <li>
                デバイス情報（デバイスの種類、OSバージョン、一意の識別子等）
              </li>
              <li>
                利用状況に関する情報（アプリの使用頻度、機能の使用状況等）
              </li>
              <li>
                クラッシュレポートおよびパフォーマンスデータ
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第2条（情報の利用目的）
            </h2>
            <p className="text-gray-600 mb-4">
              当方は、収集した情報を以下の目的で利用します。
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>本アプリの機能提供およびサービスの維持・改善</li>
              <li>ユーザーサポートの提供</li>
              <li>本アプリの利用状況の分析および品質向上</li>
              <li>新機能や更新情報のお知らせ</li>
              <li>不正行為の防止およびセキュリティの確保</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第3条（第三者への提供）
            </h2>
            <p className="text-gray-600 mb-4">
              当方は、以下の場合を除き、ユーザーの個人情報を第三者に提供することはありません。
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>ユーザーの同意がある場合</li>
              <li>法令に基づく場合</li>
              <li>
                人の生命、身体または財産の保護のために必要がある場合であって、ユーザーの同意を得ることが困難であるとき
              </li>
              <li>
                国の機関もしくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第4条（データの保管とセキュリティ）
            </h2>
            <p className="text-gray-600 mb-4">
              当方は、ユーザーの個人情報を適切に管理し、不正アクセス、紛失、破壊、改ざんおよび漏洩等を防止するため、必要かつ適切なセキュリティ対策を講じます。
            </p>
            <p className="text-gray-600">
              本アプリで入力された家計簿データは、原則としてユーザーのデバイス内にローカル保存されます。クラウド同期機能を利用する場合は、暗号化された通信を通じてデータが送受信されます。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第5条（ユーザーの権利）
            </h2>
            <p className="text-gray-600 mb-4">
              ユーザーは、当方に対して以下の権利を有します。
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>個人情報の開示請求</li>
              <li>個人情報の訂正・追加・削除の請求</li>
              <li>個人情報の利用停止・消去の請求</li>
            </ul>
            <p className="text-gray-600 mt-4">
              これらの請求を行う場合は、下記のお問い合わせ先までご連絡ください。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第6条（プライバシーポリシーの変更）
            </h2>
            <p className="text-gray-600">
              当方は、必要に応じて本ポリシーを変更することがあります。変更後のプライバシーポリシーは、本アプリ内または当ウェブサイトに掲載した時点から効力を生じるものとします。重要な変更がある場合は、アプリ内通知等の適切な方法でお知らせします。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第7条（お問い合わせ先）
            </h2>
            <p className="text-gray-600">
              本ポリシーに関するお問い合わせは、以下の連絡先までお願いいたします。
            </p>
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-600">
                <span className="font-medium">運営者：</span>佐藤博亮
              </p>
              <p className="text-gray-600">
                <span className="font-medium">所在地：</span>神奈川県
              </p>
              <p className="text-gray-600">
                <span className="font-medium">メールアドレス：</span>
                <a
                  href="mailto:japandeveloper92@gmail.com"
                  className="text-primary hover:underline"
                >
                  japandeveloper92@gmail.com
                </a>
              </p>
            </div>
          </section>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-gray-500 text-sm">制定日：2024年1月1日</p>
            <p className="text-gray-500 text-sm">最終改定日：2024年1月1日</p>
          </div>
        </div>
      </div>
    </div>
  );
}
