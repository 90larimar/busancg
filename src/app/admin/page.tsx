"use client";

import { Button } from "@/components/ui/button";
import type { FAQItem, GalleryItem, PortfolioItem, ReviewItem, SiteSettings } from "../../../data/defaults";
import { Lock, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

type Tab = "portfolio" | "gallery" | "reviews" | "faq" | "settings";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("portfolio");
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [faq, setFaq] = useState<FAQItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({ bannerImage: "", representativeImage: "" });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const headers = { Authorization: `Bearer ${password}` };

  const login = async () => {
    const res = await fetch("/api/admin?type=portfolio", { headers });
    if (res.ok) {
      setAuthenticated(true);
      loadData("portfolio");
    } else {
      alert("비밀번호가 올바르지 않습니다.");
    }
  };

  const loadData = async (type: Tab) => {
    const res = await fetch(`/api/admin?type=${type}`, { headers });
    const data = await res.json();
    if (type === "portfolio") setPortfolio(data);
    if (type === "gallery") setGallery(data);
    if (type === "reviews") setReviews(data);
    if (type === "faq") setFaq(data);
    if (type === "settings") setSettings(data);
  };

  const saveData = async (type: Tab, data: unknown) => {
    setSaving(true);
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ type, data }),
    });
    setSaving(false);
    if (res.ok) {
      setMessage("저장되었습니다.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const switchTab = (tab: Tab) => {
    setActiveTab(tab);
    loadData(tab);
  };

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-accent px-5">
        <div className="card-premium w-full max-w-md p-8">
          <div className="mb-6 flex flex-col items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/images/%EC%B2%A0%EB%AA%A8%EB%A1%9C%EA%B3%A0%20(3).png" alt="철모" className="h-16 w-16 object-contain" />
            <div className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-primary" />
              <h1 className="text-xl font-bold text-secondary">관리자 로그인</h1>
            </div>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && login()}
            className="admin-input"
            placeholder="관리자 비밀번호"
          />
          <Button onClick={login} className="mt-4 w-full">
            로그인
          </Button>
        </div>
      </div>
    );
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "portfolio", label: "시공사례" },
    { id: "gallery", label: "갤러리" },
    { id: "reviews", label: "후기" },
    { id: "faq", label: "FAQ" },
    { id: "settings", label: "설정" },
  ];

  return (
    <div className="min-h-screen bg-accent px-5 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold">
            관리자 <span className="text-primary">패널</span>
          </h1>
          <a href="/" className="text-sm text-white/50 hover:text-brand-yellow">
            ← 홈으로
          </a>
        </div>

        <div className="mb-6 flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-primary text-secondary"
                  : "bg-white text-muted hover:bg-white/80"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {message && (
          <div className="mb-4 rounded-xl border border-brand-yellow/20 bg-brand-yellow/5 p-3 text-sm text-brand-yellow">
            {message}
          </div>
        )}

        {activeTab === "portfolio" && (
          <AdminPortfolio
            items={portfolio}
            onChange={setPortfolio}
            onSave={() => saveData("portfolio", portfolio)}
            saving={saving}
          />
        )}
        {activeTab === "gallery" && (
          <AdminGallery
            items={gallery}
            onChange={setGallery}
            onSave={() => saveData("gallery", gallery)}
            saving={saving}
          />
        )}
        {activeTab === "reviews" && (
          <AdminReviews
            items={reviews}
            onChange={setReviews}
            onSave={() => saveData("reviews", reviews)}
            saving={saving}
          />
        )}
        {activeTab === "faq" && (
          <AdminFAQ
            items={faq}
            onChange={setFaq}
            onSave={() => saveData("faq", faq)}
            saving={saving}
          />
        )}
        {activeTab === "settings" && (
          <div className="card-premium space-y-4 p-6">
            <h3 className="font-semibold text-secondary">배너 / 대표사진</h3>
            <input
              value={settings.bannerImage}
              onChange={(e) => setSettings({ ...settings, bannerImage: e.target.value })}
              placeholder="배너 이미지 URL"
              className="admin-input"
            />
            <input
              value={settings.representativeImage}
              onChange={(e) => setSettings({ ...settings, representativeImage: e.target.value })}
              placeholder="대표 사진 URL"
              className="admin-input"
            />
            <Button onClick={() => saveData("settings", settings)} size="sm" disabled={saving}>
              {saving ? "저장 중..." : "저장"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function AdminPortfolio({
  items,
  onChange,
  onSave,
  saving,
}: {
  items: PortfolioItem[];
  onChange: (items: PortfolioItem[]) => void;
  onSave: () => void;
  saving: boolean;
}) {
  const add = () => {
    onChange([
      ...items,
      {
        id: Date.now().toString(),
        title: "",
        location: "",
        category: "상가철거",
        beforeImage: "",
        afterImage: "",
        createdAt: new Date().toISOString().split("T")[0],
      },
    ]);
  };

  const update = (id: string, field: keyof PortfolioItem, value: string) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const remove = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="card-glass space-y-3 p-5">
          <div className="flex justify-between">
            <span className="text-sm font-semibold text-brand-yellow">시공사례</span>
            <button onClick={() => remove(item.id)} className="text-red-400 hover:text-red-300">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <input
            value={item.title}
            onChange={(e) => update(item.id, "title", e.target.value)}
            placeholder="제목"
            className="admin-input"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={item.location}
              onChange={(e) => update(item.id, "location", e.target.value)}
              placeholder="위치"
              className="admin-input"
            />
            <input
              value={item.category}
              onChange={(e) => update(item.id, "category", e.target.value)}
              placeholder="카테고리"
              className="admin-input"
            />
          </div>
          <input
            value={item.beforeImage}
            onChange={(e) => update(item.id, "beforeImage", e.target.value)}
            placeholder="Before 이미지 URL"
            className="admin-input"
          />
          <input
            value={item.afterImage}
            onChange={(e) => update(item.id, "afterImage", e.target.value)}
            placeholder="After 이미지 URL"
            className="admin-input"
          />
        </div>
      ))}
      <div className="flex gap-3">
        <Button onClick={add} variant="outline" size="sm">
          <Plus className="h-4 w-4" /> 추가
        </Button>
        <Button onClick={onSave} size="sm" disabled={saving}>
          {saving ? "저장 중..." : "저장"}
        </Button>
      </div>
    </div>
  );
}

function AdminGallery({
  items,
  onChange,
  onSave,
  saving,
}: {
  items: GalleryItem[];
  onChange: (items: GalleryItem[]) => void;
  onSave: () => void;
  saving: boolean;
}) {
  const add = () => {
    onChange([
      ...items,
      {
        id: Date.now().toString(),
        title: "",
        location: "",
        category: "상가철거",
        image: "",
        aspectRatio: "4/3",
        createdAt: new Date().toISOString().split("T")[0],
      },
    ]);
  };

  const update = (id: string, field: keyof GalleryItem, value: string) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const remove = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="card-glass space-y-3 p-5">
          <div className="flex justify-between">
            <span className="text-sm font-semibold text-brand-yellow">갤러리</span>
            <button onClick={() => remove(item.id)} className="text-red-400 hover:text-red-300">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <input
            value={item.title}
            onChange={(e) => update(item.id, "title", e.target.value)}
            placeholder="제목"
            className="admin-input"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={item.location}
              onChange={(e) => update(item.id, "location", e.target.value)}
              placeholder="위치"
              className="admin-input"
            />
            <input
              value={item.category}
              onChange={(e) => update(item.id, "category", e.target.value)}
              placeholder="카테고리"
              className="admin-input"
            />
          </div>
          <input
            value={item.image}
            onChange={(e) => update(item.id, "image", e.target.value)}
            placeholder="이미지 URL"
            className="admin-input"
          />
          <input
            value={item.aspectRatio || "4/3"}
            onChange={(e) => update(item.id, "aspectRatio", e.target.value)}
            placeholder="비율 (예: 4/3, 3/4, 16/9)"
            className="admin-input"
          />
        </div>
      ))}
      <div className="flex gap-3">
        <Button onClick={add} variant="outline" size="sm">
          <Plus className="h-4 w-4" /> 추가
        </Button>
        <Button onClick={onSave} size="sm" disabled={saving}>
          {saving ? "저장 중..." : "저장"}
        </Button>
      </div>
    </div>
  );
}

function AdminReviews({
  items,
  onChange,
  onSave,
  saving,
}: {
  items: ReviewItem[];
  onChange: (items: ReviewItem[]) => void;
  onSave: () => void;
  saving: boolean;
}) {
  const add = () => {
    onChange([
      ...items,
      {
        id: Date.now().toString(),
        name: "",
        location: "",
        rating: 5,
        content: "",
        service: "",
        createdAt: new Date().toISOString().split("T")[0],
      },
    ]);
  };

  const update = (id: string, field: keyof ReviewItem, value: string | number) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const remove = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="card-glass space-y-3 p-5">
          <div className="flex justify-between">
            <span className="text-sm font-semibold text-brand-yellow">후기</span>
            <button onClick={() => remove(item.id)} className="text-red-400 hover:text-red-300">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              value={item.name}
              onChange={(e) => update(item.id, "name", e.target.value)}
              placeholder="이름"
              className="admin-input"
            />
            <input
              value={item.location}
              onChange={(e) => update(item.id, "location", e.target.value)}
              placeholder="지역"
              className="admin-input"
            />
            <input
              value={item.service}
              onChange={(e) => update(item.id, "service", e.target.value)}
              placeholder="서비스"
              className="admin-input"
            />
          </div>
          <textarea
            value={item.content}
            onChange={(e) => update(item.id, "content", e.target.value)}
            placeholder="후기 내용"
            rows={3}
            className="admin-input resize-none"
          />
        </div>
      ))}
      <div className="flex gap-3">
        <Button onClick={add} variant="outline" size="sm">
          <Plus className="h-4 w-4" /> 추가
        </Button>
        <Button onClick={onSave} size="sm" disabled={saving}>
          {saving ? "저장 중..." : "저장"}
        </Button>
      </div>
    </div>
  );
}

function AdminFAQ({
  items,
  onChange,
  onSave,
  saving,
}: {
  items: FAQItem[];
  onChange: (items: FAQItem[]) => void;
  onSave: () => void;
  saving: boolean;
}) {
  const add = () => {
    onChange([
      ...items,
      {
        id: Date.now().toString(),
        question: "",
        answer: "",
        order: items.length + 1,
      },
    ]);
  };

  const update = (id: string, field: keyof FAQItem, value: string | number) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const remove = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="card-glass space-y-3 p-5">
          <div className="flex justify-between">
            <span className="text-sm font-semibold text-brand-yellow">FAQ #{item.order}</span>
            <button onClick={() => remove(item.id)} className="text-red-400 hover:text-red-300">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <input
            value={item.question}
            onChange={(e) => update(item.id, "question", e.target.value)}
            placeholder="질문"
            className="admin-input"
          />
          <textarea
            value={item.answer}
            onChange={(e) => update(item.id, "answer", e.target.value)}
            placeholder="답변"
            rows={3}
            className="admin-input resize-none"
          />
        </div>
      ))}
      <div className="flex gap-3">
        <Button onClick={add} variant="outline" size="sm">
          <Plus className="h-4 w-4" /> 추가
        </Button>
        <Button onClick={onSave} size="sm" disabled={saving}>
          {saving ? "저장 중..." : "저장"}
        </Button>
      </div>
    </div>
  );
}
