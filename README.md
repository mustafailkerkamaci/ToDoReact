# 📝 ToDoReact App

Patika.dev Front-End eğitimi sürecinde **React** ve **Vite** kullanılarak geliştirilmiş, modern ve minimalist bir yapılacaklar listesi (Todo List) uygulaması.

Proje, klasik TodoMVC tasarımına sadık kalınarak; bileşen tabanlı mimari (Component Based Architecture) ve React Hooks (`useState`) yapıları kullanılarak oluşturulmuştur.



## 🚀 Özellikler

Uygulama aşağıdaki temel işlevlerin tamamını sorunsuz yerine getirir:

* **✅ Görev Ekleme:** Input alanına yazıp `Enter` tuşuna basarak listeye yeni görev eklenebilir.
* **✅ Tamamlandı İşaretleme:** Görevlerin yanındaki yuvarlağa tıklayarak "yapıldı" veya "yapılmadı" olarak işaretlenebilir (Toggle).
* **✅ Görev Silme:** Görevin üzerine gelince sağda çıkan `X` butonu ile görev silinebilir.
* **✅ Filtreleme:**
    * **All:** Tüm görevleri listeler.
    * **Active:** Sadece henüz tamamlanmamış görevleri gösterir.
    * **Completed:** Sadece tamamlanmış görevleri gösterir.
* **✅ Toplu Temizlik (Clear Completed):** Tamamlanan tüm görevleri tek tıkla listeden temizler.
* **✅ Dinamik Sayaç:** Sol alt köşede tamamlanmayı bekleyen kaç görev kaldığını canlı olarak gösterir.

## 🛠️ Kullanılan Teknolojiler

* **React** (Hooks yapısı ile)
* **Vite** (Hızlı derleme ve geliştirme ortamı için)
* **JavaScript (ES6+)**
* **CSS3** (Stillendirme)
* **Prop Drilling** (Veri aktarımı için)

* ## 📂 Proje Yapısı

Proje, yönetilebilirliği artırmak için modüler bir yapıda tasarlanmıştır:

```text
src/
|--- components/
|    |--- Header/          # Başlık ve Yeni Ekleme Formu
|    |--- Content/         # Liste ve Görev Öğeleri (TodoList, TodoItem)
|    |--- Footer/          # Filtreleme ve Sayaç (ContentFooter)
|--- App.jsx               # Ana State Yönetimi (Parent Component)
|--- main.jsx              # Giriş Noktası
