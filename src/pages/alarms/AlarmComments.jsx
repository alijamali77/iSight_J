import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "react-toastify";
import agent from "../../app/agent";
import { store } from "../../app/stores/store";
import { getRelativeTime } from "../../app/utilities/datetimeUtility";

export default observer(function AlarmComments({ data, alarmId, afterAddComment }) {
  const inputRef = useRef();
  const [initialComments, setInitialComments] = useState(Array.isArray(data) ? data : []);

  useEffect(() => {
    setInitialComments(Array.isArray(data) ? data : []);
  }, [data]);

  const sameId = (a, b) => String(a) === String(b);

  // ادغام و Dedup: منبع حقیقت = ادغام initial + live
  const mergedComments = useMemo(() => {
    const live = store.commentStore.comments.filter((c) => sameId(c.alarmId, alarmId));
    const all = [...initialComments, ...live];

    // کلید پایدار: اولویت با comment.id اگر داشت؛ در غیر این صورت کامپوزیت
    const map = new Map();
    all.forEach((c) => {
      const key =
        c.id ??
        `${c.username || c.firstname || ""}|${c.content}|${new Date(c.createAt).getTime()}`;
      if (!map.has(key)) map.set(key, c);
    });
    // می‌تونی مرتب‌سازی هم بکنی (مثلاً بر اساس createAt)
    return Array.from(map.values()).sort(
      (a, b) => new Date(a.createAt).getTime() - new Date(b.createAt).getTime()
    );
  }, [initialComments, alarmId, store.commentStore.comments]);

  const submit = () => {
    const text = (inputRef.current?.value || "").trim();
    if (!text) return;
    commentMutation.mutate({ alarmId, comment: text });
  };

  const commentMutation = useMutation({
    mutationFn: (model) => agent.isite.addComment(model),
    onSuccess: () => {
      toast.success("your comment added successfully");
      if (inputRef.current) inputRef.current.value = "";
      // نمایش لحظه‌ای توسط SignalR → کافی است
      if (afterAddComment) afterAddComment();
    },
  });

  return (
    <div className="pb-5">
      <ul className="divide-bottom mb-12 px-4" style={{ maxHeight: "400px", overflowY: "auto" }}>
        {mergedComments.map((item, idx) => {
          const key =
            item.id ??
            `${item.username || item.firstname || ""}|${item.content}|${new Date(
              item.createAt
            ).getTime()}`;
          return (
            <li key={key} className="py-3">
              <div className="flex pb-2 justify-between items-center">
                <p className="text-base">
                  {item.firstname} {item.lastname}
                </p>
                <p className="text-xs text-gray">{getRelativeTime(item.createAt)}</p>
              </div>
              <p className="leading-8 color-4">{item.content}</p>
            </li>
          );
        })}
      </ul>

      <div
        className="w-full absolute bottom-0 overflow-hidden left-0 h-15"
        style={{ borderRadius: "0 0 16px 16px" }}
      >
        <input
          ref={inputRef}
          type="text"
          placeholder="Write your comment here..."
          className="h-full w-full bg-dark-gray text-black border-t text-base border-none px-10"
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
        />
        <button
          onClick={submit}
          className="pointer absolute right-4 top-half -translate-y-half bg-transparent border-primary-25 border pr-2 py-2 pl-3 rounded-full"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none">
            <path
              d="M9.50978 4.23062L18.0698 8.51062C21.9098 10.4306 21.9098 13.5706 18.0698 15.4906L9.50978 19.7706C3.74978 22.6506 1.39978 20.2906 4.27978 14.5406L5.14978 12.8106C5.36978 12.3706 5.36978 11.6406 5.14978 11.2006L4.27978 9.46062C1.39978 3.71062 3.75978 1.35062 9.50978 4.23062Z"
              stroke="#906E3E"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5.43994 12H10.8399"
              stroke="#906E3E"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
});
