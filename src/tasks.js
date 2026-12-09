const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function addTask(list, title, due) {
  if (typeof title !== 'string' || title.trim().length === 0) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }

  const cleanTitle = title.trim();
  if (cleanTitle.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }

  if (due !== null) {
    const match = typeof due === 'string' && /^(\d{4})-(\d{2})-(\d{2})$/.exec(due);
    if (!match) {
      throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const daysInMonth = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (year === 0 || month < 1 || month > 12 || day < 1 || day > daysInMonth[month - 1]) {
      throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
    }
  }

  let largestId = 0n;
  for (const task of list) {
    const match = typeof task.id === 'string' && /^T(\d+)$/.exec(task.id);
    if (match) {
      const id = BigInt(match[1]);
      if (id > largestId) {
        largestId = id;
      }
    }
  }

  const task = { id: `T${largestId + 1n}`, title: cleanTitle, due, done: false };
  return [...list, task];
}
module.exports = { tasks, markDone, addTask };
