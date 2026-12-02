import { navigateTo, setHeroSlide } from './navigation.js';
import {
  filterHomeSubjects,
  renderSubjectsGrid,
  renderHomeRecentGuides,
  renderGuidesView,
  openGuideModal,
  openBookModal,
  closeReaderModal,
  simulateDownload
} from './home-guides.js';
import {
  filterPlans,
  renderPlansTable,
  renderBooksView,
  switchMaterialSubtab,
  renderStudyResources,
  renderGlossary
} from './academic-resources.js';
import {
  renderForumThreads,
  handleNewForumPost,
  handleReplySubmit,
  renderAnnouncements
} from './community.js';
import { handleGlobalSearch, clearGlobalSearch } from './search.js';
import { showToast } from './notifications.js';
import { toggleTheme } from './theme.js';
import {
  toggleAuthMenu,
  closeAuthMenu,
  selectAuthRole,
  showAuthRoles,
  handleLogin,
  logout
} from './auth.js';

Object.assign(window, {
  navigateTo,
  setHeroSlide,
  filterHomeSubjects,
  renderGuidesView,
  openGuideModal,
  openBookModal,
  closeReaderModal,
  simulateDownload,
  filterPlans,
  renderBooksView,
  switchMaterialSubtab,
  renderGlossary,
  handleNewForumPost,
  handleReplySubmit,
  handleGlobalSearch,
  clearGlobalSearch,
  showToast,
  toggleTheme,
  toggleAuthMenu,
  closeAuthMenu,
  selectAuthRole,
  showAuthRoles,
  handleLogin,
  logout
});

window.addEventListener('DOMContentLoaded', () => {
  renderSubjectsGrid();
  renderHomeRecentGuides();
  renderGuidesView();
  renderPlansTable();
  renderBooksView();
  renderStudyResources();
  renderGlossary();
  renderForumThreads();
  renderAnnouncements();
});
