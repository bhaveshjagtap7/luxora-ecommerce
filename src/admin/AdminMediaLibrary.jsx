import React, { useState, useEffect } from 'react';
import {
  Folder,
  FolderPlus,
  UploadCloud,
  Search,
  Trash2,
  Edit2,
  FileImage,
  Video,
  FileText,
  Check,
  X,
  Sparkles,
  Crop,
  Layers,
  RefreshCw
} from 'lucide-react';

export default function AdminMediaLibrary() {
  const [folders, setFolders] = useState([]);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedFolder, setSelectedFolder] = useState(null);

  // New folder modal
  const [folderModal, setFolderModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  // Upload modal
  const [uploadModal, setUploadModal] = useState(false);
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaName, setMediaName] = useState('');
  const [mediaType, setMediaType] = useState('IMAGE');

  // Preview modal
  const [previewFile, setPreviewFile] = useState(null);

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const folderParam = selectedFolder ? `?folderId=${selectedFolder}` : '';
      const searchParam = search ? `?search=${encodeURIComponent(search)}` : folderParam;
      const res = await fetch(`/api/v1/media${searchParam}`);
      const data = await res.json();
      if (data.success) {
        setFolders(data.folders || []);
        setFiles(data.files || []);
      }
    } catch (err) {
      console.error('Failed to load media assets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, [selectedFolder, search]);

  const handleCreateFolder = async (e) => {
    e.preventDefault();
    if (!newFolderName) return;
    try {
      const res = await fetch('/api/v1/media/folder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newFolderName, parentId: selectedFolder })
      });
      const data = await res.json();
      if (data.success) {
        setFolderModal(false);
        setNewFolderName('');
        fetchMedia();
      }
    } catch (err) {
      alert('Failed to create folder.');
    }
  };

  const handleUploadFile = async (e) => {
    e.preventDefault();
    if (!mediaUrl) return;
    try {
      const res = await fetch('/api/v1/media/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: mediaName || 'Luxora Asset ' + Date.now(),
          url: mediaUrl,
          type: mediaType,
          folderId: selectedFolder
        })
      });
      const data = await res.json();
      if (data.success) {
        setUploadModal(false);
        setMediaUrl('');
        setMediaName('');
        fetchMedia();
      }
    } catch (err) {
      alert('Failed to save media file.');
    }
  };

  const handleDeleteFile = async (id) => {
    if (!confirm('Are you sure you want to delete this media asset?')) return;
    try {
      await fetch(`/api/v1/media/file/${id}`, { method: 'DELETE' });
      fetchMedia();
    } catch (err) {
      alert('Failed to delete file.');
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#E2D4C9] pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#C8A96A]" />
            <h1 className="font-serif text-2xl font-bold text-[#111111]">Enterprise Media Library</h1>
          </div>
          <p className="text-xs text-[#6B6B6B] mt-1">Organize high-resolution luxury campaign photos, 4K videos & assets.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setFolderModal(true)}
            className="px-4 py-2.5 bg-white border border-[#E2D4C9] text-[#111111] hover:bg-[#FAF8F5] rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-sm"
          >
            <FolderPlus className="w-4 h-4 text-[#C8A96A]" />
            <span>New Folder</span>
          </button>

          <button
            onClick={() => setUploadModal(true)}
            className="px-4 py-2.5 bg-[#C8A96A] hover:bg-[#b59556] text-[#111111] font-bold rounded-xl text-xs flex items-center gap-2 transition-all shadow-md"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload Media</span>
          </button>
        </div>
      </div>

      {/* Search & Navigation Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#E2D4C9] shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C733E]" />
          <input
            type="text"
            placeholder="Search assets by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none focus:border-[#C8A96A]"
          />
        </div>

        {selectedFolder && (
          <button
            onClick={() => setSelectedFolder(null)}
            className="text-xs font-bold text-[#C8A96A] hover:underline flex items-center gap-1"
          >
            &larr; Return to Root Media Directory
          </button>
        )}
      </div>

      {/* Folders Grid */}
      {folders.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#8C733E]">Folders</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {folders.map((f) => (
              <div
                key={f.id}
                onClick={() => setSelectedFolder(f.id)}
                className="p-4 bg-white border border-[#E2D4C9] rounded-2xl hover:border-[#C8A96A] cursor-pointer flex items-center gap-3 shadow-sm hover:shadow-md transition-all"
              >
                <Folder className="w-6 h-6 text-[#C8A96A]" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#111111] truncate">{f.name}</p>
                  <p className="text-[10px] text-[#6B6B6B]">{f._count?.files || 0} Files</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Files Grid */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#8C733E]">Media Files</h2>
        {files.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-[#E2D4C9]">
            <FileImage className="w-8 h-8 text-[#C8A96A] mx-auto mb-2 opacity-50" />
            <p className="text-xs text-[#6B6B6B]">No media files in this directory.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {files.map((file) => (
              <div
                key={file.id}
                className="group relative bg-white border border-[#E2D4C9] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                <div className="aspect-square bg-[#FAF8F5] overflow-hidden flex items-center justify-center">
                  {file.type === 'VIDEO' ? (
                    <Video className="w-10 h-10 text-[#C8A96A]" />
                  ) : (
                    <img src={file.url} alt={file.name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" />
                  )}
                </div>

                <div className="p-3">
                  <p className="text-xs font-bold text-[#111111] truncate">{file.name}</p>
                  <span className="text-[9px] uppercase tracking-widest text-[#C8A96A] font-bold">{file.type}</span>
                </div>

                {/* Overlay Controls */}
                <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all bg-black/70 backdrop-blur-md p-1 rounded-xl">
                  <button
                    onClick={() => setPreviewFile(file)}
                    className="p-1.5 text-white hover:text-[#C8A96A]"
                  >
                    <Crop className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteFile(file.id)}
                    className="p-1.5 text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upload File Modal */}
      {uploadModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleUploadFile} className="bg-white max-w-md w-full rounded-3xl p-6 space-y-4 border border-[#C8A96A] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E2D4C9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#111111]">Upload New Media</h3>
              <button type="button" onClick={() => setUploadModal(false)}><X className="w-5 h-5 text-[#8C733E]" /></button>
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Media Title</label>
              <input
                type="text"
                placeholder="e.g. Campaign_Hero_Spring.jpg"
                value={mediaName}
                onChange={(e) => setMediaName(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Image / Video URL</label>
              <input
                type="url"
                required
                placeholder="https://images.unsplash.com/..."
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Media Type</label>
              <select
                value={mediaType}
                onChange={(e) => setMediaType(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              >
                <option value="IMAGE">Image (JPG, PNG, WebP)</option>
                <option value="VIDEO">Video (MP4, MOV)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#C8A96A] hover:bg-[#b59556] text-[#111111] font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
            >
              Add To Library
            </button>
          </form>
        </div>
      )}

      {/* New Folder Modal */}
      {folderModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleCreateFolder} className="bg-white max-w-sm w-full rounded-3xl p-6 space-y-4 border border-[#C8A96A] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E2D4C9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#111111]">Create Directory</h3>
              <button type="button" onClick={() => setFolderModal(false)}><X className="w-5 h-5 text-[#8C733E]" /></button>
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Folder Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Lookbook 2026"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#111111] text-[#C8A96A] font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
            >
              Create Folder
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
