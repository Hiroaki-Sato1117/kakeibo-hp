import { Metadata } from "next";

export const metadata: Metadata = {
  title: "利用規約 | 本当に貯まる家計簿",
  description: "本当に貯まる家計簿の利用規約について",
};

export default function Terms() {
  return (
    <div className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">利用規約</h1>

        <div className="prose prose-gray max-w-none">
          <p className="text-gray-600 mb-8">
            この利用規約（以下「本規約」といいます）は、佐藤博亮（以下「当方」といいます）が提供する本当に貯まる家計簿（以下「本アプリ」といいます）の利用条件を定めるものです。ユーザーの皆さま（以下「ユーザー」といいます）には、本規約に従って本アプリをご利用いただきます。
          </p>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第1条（適用）
            </h2>
            <ol className="list-decimal pl-6 text-gray-600 space-y-2">
              <li>
                本規約は、ユーザーと当方との間の本アプリの利用に関わる一切の関係に適用されるものとします。
              </li>
              <li>
                当方は本アプリに関し、本規約のほか、ご利用にあたってのルール等、各種の定め（以下「個別規定」といいます）をすることがあります。これら個別規定はその名称のいかんに関わらず、本規約の一部を構成するものとします。
              </li>
              <li>
                本規約の規定が前条の個別規定の規定と矛盾する場合には、個別規定において特段の定めなき限り、個別規定の規定が優先されるものとします。
              </li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第2条（サービス概要）
            </h2>
            <p className="text-gray-600 mb-4">
              本アプリは、ユーザーの日々の収入・支出を記録し、家計管理を支援するためのアプリケーションです。主な機能は以下のとおりです。
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>収入・支出の記録機能</li>
              <li>支出のカテゴリ分類および分析機能</li>
              <li>予算管理機能</li>
              <li>収支レポートの表示機能</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第3条（利用条件）
            </h2>
            <ol className="list-decimal pl-6 text-gray-600 space-y-2">
              <li>
                ユーザーは、本規約に同意の上、本アプリをダウンロードおよび使用するものとします。
              </li>
              <li>
                未成年者が本アプリを利用する場合には、法定代理人の同意を得るものとします。
              </li>
              <li>
                ユーザーは、自己の責任において本アプリを利用するものとし、本アプリの利用に関連して行った一切の行為およびその結果について責任を負います。
              </li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第4条（禁止事項）
            </h2>
            <p className="text-gray-600 mb-4">
              ユーザーは、本アプリの利用にあたり、以下の行為をしてはなりません。
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>法令または公序良俗に違反する行為</li>
              <li>犯罪行為に関連する行為</li>
              <li>
                本アプリに含まれる著作権、商標権その他の知的財産権を侵害する行為
              </li>
              <li>
                当方、他のユーザー、またはその他第三者のサーバーまたはネットワークの機能を破壊したり、妨害したりする行為
              </li>
              <li>本アプリの運営を妨害するおそれのある行為</li>
              <li>不正アクセスをし、またはこれを試みる行為</li>
              <li>他のユーザーに関する個人情報等を収集または蓄積する行為</li>
              <li>不正な目的を持って本アプリを利用する行為</li>
              <li>
                本アプリの他のユーザーまたはその他の第三者に不利益、損害、不快感を与える行為
              </li>
              <li>他のユーザーに成りすます行為</li>
              <li>
                当方のサービスに関連して、反社会的勢力に対して直接または間接に利益を供与する行為
              </li>
              <li>
                本アプリのリバースエンジニアリング、逆コンパイル、逆アセンブル、その他の方法でソースコードを解読しようとする行為
              </li>
              <li>その他、当方が不適切と判断する行為</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第5条（本アプリの提供の停止等）
            </h2>
            <ol className="list-decimal pl-6 text-gray-600 space-y-2">
              <li>
                当方は、以下のいずれかの事由があると判断した場合、ユーザーに事前に通知することなく本アプリの全部または一部の提供を停止または中断することができるものとします。
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>
                    本アプリにかかるコンピュータシステムの保守点検または更新を行う場合
                  </li>
                  <li>
                    地震、落雷、火災、停電または天災などの不可抗力により、本アプリの提供が困難となった場合
                  </li>
                  <li>コンピュータまたは通信回線等が事故により停止した場合</li>
                  <li>その他、当方が本アプリの提供が困難と判断した場合</li>
                </ul>
              </li>
              <li>
                当方は、本アプリの提供の停止または中断により、ユーザーまたは第三者が被ったいかなる不利益または損害についても、一切の責任を負わないものとします。
              </li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第6条（免責事項）
            </h2>
            <ol className="list-decimal pl-6 text-gray-600 space-y-2">
              <li>
                当方は、本アプリに事実上または法律上の瑕疵（安全性、信頼性、正確性、完全性、有効性、特定の目的への適合性、セキュリティなどに関する欠陥、エラーやバグ、権利侵害などを含みます）がないことを明示的にも黙示的にも保証しておりません。
              </li>
              <li>
                当方は、本アプリに起因してユーザーに生じたあらゆる損害について、当方の故意または重過失による場合を除き、一切の責任を負いません。
              </li>
              <li>
                当方は、本アプリに関して、ユーザーと他のユーザーまたは第三者との間において生じた取引、連絡または紛争等について一切責任を負いません。
              </li>
              <li>
                本アプリで提供される情報は、家計管理の参考情報であり、投資や財務に関する専門的なアドバイスではありません。重要な財務上の決定を行う際は、専門家にご相談ください。
              </li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第7条（サービス内容の変更等）
            </h2>
            <p className="text-gray-600">
              当方は、ユーザーに通知することなく、本アプリの内容を変更し、または本アプリの提供を中止することができるものとし、これによってユーザーに生じた損害について一切の責任を負いません。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第8条（利用規約の変更）
            </h2>
            <ol className="list-decimal pl-6 text-gray-600 space-y-2">
              <li>
                当方は、必要と判断した場合には、ユーザーに通知することなくいつでも本規約を変更することができるものとします。
              </li>
              <li>
                変更後の利用規約は、当方ウェブサイトに掲示した時点から効力を生じるものとします。
              </li>
              <li>
                本規約の変更後、本アプリの利用を継続した場合には、当該ユーザーは変更後の規約に同意したものとみなします。
              </li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第9条（個人情報の取扱い）
            </h2>
            <p className="text-gray-600">
              当方は、本アプリの利用によって取得する個人情報については、当方「プライバシーポリシー」に従い適切に取り扱うものとします。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第10条（準拠法・裁判管轄）
            </h2>
            <ol className="list-decimal pl-6 text-gray-600 space-y-2">
              <li>本規約の解釈にあたっては、日本法を準拠法とします。</li>
              <li>
                本アプリに関して紛争が生じた場合には、横浜地方裁判所を第一審の専属的合意管轄裁判所とします。
              </li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              第11条（お問い合わせ先）
            </h2>
            <p className="text-gray-600">
              本規約に関するお問い合わせは、以下の連絡先までお願いいたします。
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
