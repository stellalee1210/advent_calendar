import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./MissionUpload.css"; // [이름 변경]

const MissionUpload = () => {
  // [컴포넌트 이름 변경]
  const { day } = useParams();
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [editId, setEditId] = useState(null);

  // [수정] 저장소 키 이름 변경 (기존 데이터와 분리됨)
  const STORAGE_KEY = `mission_posts_${day}`;

  useEffect(() => {
    const savedPosts = localStorage.getItem(STORAGE_KEY);
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    }
  }, [day]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content && !image) {
      alert("사진이나 글을 입력해주세요!");
      return;
    }

    let updatedPosts;
    if (editId) {
      updatedPosts = posts.map((post) =>
        post.id === editId
          ? { ...post, content, image: image || post.image }
          : post
      );
      setEditId(null);
    } else {
      const newPost = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        content,
        image,
      };
      updatedPosts = [newPost, ...posts];
    }
    setPosts(updatedPosts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPosts));
    setContent("");
    setImage(null);
    setPreview(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("정말 삭제하시겠습니까?")) {
      const updatedPosts = posts.filter((post) => post.id !== id);
      setPosts(updatedPosts);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPosts));
    }
  };

  const handleEdit = (post) => {
    setEditId(post.id);
    setContent(post.content);
    setPreview(post.image);
    setImage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    // [수정] 클래스 이름 변경 verify -> mission
    <div className="mission-container">
      <header className="mission-header">
        <button className="back-btn" onClick={() => navigate("/")}>
          ← 캘린더로 돌아가기
        </button>
        <h1>🎄 {day}일의 미션 🎄</h1>
      </header>

      <section className="input-section">
        <form onSubmit={handleSubmit} className="mission-form">
          <div className="image-upload-box">
            <label htmlFor="file-input" className="upload-label">
              {preview ? (
                <img src={preview} alt="미리보기" className="preview-img" />
              ) : (
                <div className="placeholder">
                  <span>📷 인증샷 남기기</span>
                </div>
              )}
            </label>
            <input
              id="file-input"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: "none" }}
            />
          </div>

          <textarea
            className="text-input"
            placeholder="미션 성공 후기를 남겨주세요..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button type="submit" className="submit-btn">
            {editId ? "수정 완료" : "미션 완료! 엽서 보내기 📮"}
          </button>
          {editId && (
            <button
              type="button"
              className="cancel-btn"
              onClick={() => {
                setEditId(null);
                setContent("");
                setPreview(null);
              }}
            >
              취소
            </button>
          )}
        </form>
      </section>

      <section className="gallery-section">
        {posts.length === 0 ? (
          <p className="empty-msg">
            아직 수행한 미션이 없어요. 첫 번째 기록을 남겨보세요!
          </p>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="postcard">
              <div className="tape"></div>
              <div className="postcard-inner">
                {post.image && (
                  <div className="postcard-img-wrapper">
                    <img src={post.image} alt="인증사진" />
                  </div>
                )}
                <div className="postcard-text">
                  <p>{post.content}</p>
                  <span className="postcard-date">{post.date}</span>
                </div>
              </div>
              <div className="postcard-actions">
                <button onClick={() => handleEdit(post)}>수정</button>
                <button onClick={() => handleDelete(post.id)}>삭제</button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default MissionUpload;
