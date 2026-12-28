// モーダルのページ(確認、入力、エラー)

import { useState } from 'react';
import { PiyoButton, PiyoErrorModal, PiyoModal, PiyoTextField } from 'piyoron-ui/react';
import { Caption, Demo, PageHead, Props } from '../parts/Demo.jsx';

// モーダルのページ
export function ModalPage() {
  // 開いているモーダルの名前(なければ null)
  const [open, setOpen] = useState(null);
  const [result, setResult] = useState('まだ何もしていない');
  const [name, setName] = useState('旅行の写真');
  const [draft, setDraft] = useState('');
  // 閉じる
  const close = () => setOpen(null);
  // 結果を残して閉じる
  const finish = (text) => {
    setResult(text);
    close();
  };
  return (
    <>
      <PageHead group="部品" title="モーダル" lead="後ろの画面を暗くして、確認や入力、エラーを出す面。外を押すか Esc でも閉じる。" />

      <Demo
        title="確認する"
        note="取り消せない操作は confirmTone を danger にする。最初のフォーカスは、取り消すボタンに置かれる。"
        code={{
          react: `
<PiyoModal
  open={open}
  onDismiss={close}
  title="項目を削除しますか"
  message="削除すると元に戻せない。"
  confirmText="削除"
  confirmTone="danger"
  onConfirm={remove}
/>`,
          js: `
import { showPiyoModal } from 'piyoron-ui';

// 決めたら true になる
const ok = await showPiyoModal({
  title: '項目を削除しますか',
  message: '削除すると元に戻せない。',
  confirmText: '削除',
  tone: 'danger',
});`,
        }}
      >
        <div className="row wrap">
          <PiyoButton onClick={() => setOpen('confirm')}>確認を出す</PiyoButton>
          <PiyoButton tone="danger" onClick={() => setOpen('delete')}>削除する</PiyoButton>
        </div>
        <Caption>結果: {result}</Caption>
      </Demo>

      <Demo
        title="中身を入れる"
        note="入力欄などを中に置ける。長いときは、題名とボタンを残して間だけスクロールする。"
        code={{
          react: `
<PiyoModal
  open={open}
  onDismiss={close}
  title="名前を変える"
  confirmText="保存"
  confirmDisabled={!name.trim()}
  onConfirm={save}
>
  <PiyoTextField value={name} onValueChange={setName} />
</PiyoModal>`,
        }}
      >
        <PiyoButton onClick={() => { setDraft(name); setOpen('rename'); }}>名前を変える</PiyoButton>
        <Caption>今の名前: {name}</Caption>
      </Demo>

      <Demo
        title="エラー"
        note="赤い印と枠が付く。onRetry を渡すと、やり直すボタンも出る。"
        code={{
          react: `
<PiyoErrorModal
  open={failed}
  onDismiss={close}
  title="保存できませんでした"
  message="通信が切れている。"
  onRetry={save}
/>`,
          js: `
import { showPiyoError } from 'piyoron-ui';

const retry = await showPiyoError({
  title: '保存できませんでした',
  message: '通信が切れている。',
  retryText: 'もう一度試す',
});`,
        }}
      >
        <PiyoButton onClick={() => setOpen('error')}>エラーを出す</PiyoButton>
      </Demo>

      <PiyoModal open={open === 'confirm'} onDismiss={() => finish('キャンセルした')} title="変更を保存しますか" message="保存すると、ほかの端末にも反映される。" confirmText="保存" onConfirm={() => finish('保存した')} />
      <PiyoModal open={open === 'delete'} onDismiss={() => finish('キャンセルした')} title="項目を削除しますか" message="削除すると元に戻せない。" confirmText="削除" confirmTone="danger" onConfirm={() => finish('削除した')} />
      <PiyoModal open={open === 'rename'} onDismiss={close} title="名前を変える" confirmText="保存" confirmDisabled={!draft.trim()} onConfirm={() => { setName(draft); close(); }}>
        <PiyoTextField value={draft} onValueChange={setDraft} aria-label="名前" />
      </PiyoModal>
      <PiyoErrorModal open={open === 'error'} onDismiss={() => finish('エラーを閉じた')} title="保存できませんでした" message="通信が切れている。" onRetry={() => finish('もう一度試した')} />

      <Props
        title="PiyoModal"
        rows={[
          ['open', 'boolean', '', '開いているか'],
          ['onDismiss', '() => void', '', '取り消すボタン、外を押す、Esc で呼ぶ。ここで open を false にする'],
          ['title / message', 'ReactNode', '', '題名と短い文'],
          ['onConfirm', '() => void', 'onDismiss', '決めるボタンを押したとき。自動では閉じない'],
          ['confirmText / dismissText', 'string | null', "'OK' / 'キャンセル'", 'ボタンの文字。null にすると出さない'],
          ['confirmTone', "'primary' | 'danger'", "'primary'", '決めるボタンの色'],
          ['confirmDisabled', 'boolean', 'false', '決めるボタンを押せなくする'],
          ['dismissible', 'boolean', 'true', 'false なら、外を押しても Esc でも閉じない'],
          ['children', 'ReactNode', '', '文の下に置く中身'],
        ]}
      />
      <Props
        title="PiyoErrorModal"
        rows={[
          ['open / onDismiss / title / message / dismissible / children', 'PiyoModal と同じ', '', ''],
          ['onRetry', '() => void', '', '渡すと、やり直すボタンを出す'],
          ['closeText / retryText', 'string', "'閉じる' / 'もう一度試す'", 'ボタンの文字'],
        ]}
      />
    </>
  );
}
