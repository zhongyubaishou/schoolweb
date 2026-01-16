        // 数据存储
        const appData = {
            currentPage: 'home',
            currentUser: null,
            news: [
                {
                    id: 1,
                    title: '我校举行2023届毕业生校园招聘会',
                    summary: '本次招聘会吸引了来自省内外的200多家企业参与，提供就业岗位5000余个，覆盖我校所有专业，为毕业生搭建了优质的就业平台。',
                    content: '本次招聘会吸引了来自省内外的200多家企业参与，包括华为、腾讯、格力、美的等知名企业，提供就业岗位5000余个，覆盖我校智能制造、信息技术、商贸旅游、艺术设计等所有专业领域。招聘会现场气氛热烈，毕业生积极与企业代表交流，了解岗位需求和企业文化。学校领导亲临现场指导工作，与企业代表深入交流，了解企业用人需求，为今后优化人才培养方案提供参考。据统计，本次招聘会现场达成就业意向超过1200人次，有效促进了毕业生就业工作。',
                    date: '2023-11-15',
                    author: '招生就业处',
                    category: 'important',
                    image: 'img/1.png',
                    views: 1234,
                    tags: ['就业', '招聘', '毕业生']
                },
                {
                    id: 2,
                    title: '我校学生在全省职业技能大赛中荣获佳绩',
                    summary: '在刚刚结束的全省职业院校技能大赛中，我校学生荣获一等奖3项、二等奖5项、三等奖8项，展现了我校高质量的教学成果。',
                    content: '在刚刚结束的全省职业院校技能大赛中，我校学生表现优异，共获得一等奖3项、二等奖5项、三等奖8项。其中，智能制造学院的"工业机器人技术应用"项目团队以优异的成绩获得一等奖，信息技术学院的"移动应用开发"项目团队和商贸与旅游学院的"电子商务技能"项目团队也分别获得一等奖。这些成绩充分展现了我校高质量的教学成果和学生扎实的专业技能。学校将继续以技能大赛为契机，深化教育教学改革，加强实践教学，培养更多高素质技术技能人才。',
                    date: '2023-11-10',
                    author: '教务处',
                    category: 'teaching',
                    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
                    views: 987,
                    tags: ['技能大赛', '教学成果', '获奖']
                },
                {
                    id: 3,
                    title: '新实训大楼正式投入使用',
                    summary: '总投资8000万元的新实训大楼已于近日正式投入使用，大楼配备了先进的实训设备，将极大改善我校实践教学条件。',
                    content: '总投资8000万元的新实训大楼已于近日正式投入使用。新实训大楼建筑面积2.5万平方米，共8层，设有智能制造实训中心、信息技术实训中心、商贸实训中心、艺术设计实训中心等四大实训中心，包含50多个专业实训室。大楼配备了先进的实训设备，包括工业机器人、3D打印机、虚拟现实设备、大数据分析平台等，将极大改善我校实践教学条件。新实训大楼的投入使用，标志着我校实训设施建设迈上新台阶，为培养高素质技术技能人才提供了有力保障。',
                    date: '2023-11-05',
                    author: '后勤处',
                    category: 'campus',
                    image: 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
                    views: 856,
                    tags: ['设施建设', '实训大楼', '实践教学']
                },
                {
                    id: 4,
                    title: '"匠心筑梦"校园文化节圆满落幕',
                    summary: '为期一周的校园文化节吸引了全校师生积极参与，开展了技能展示、文化讲座、文艺演出等30余项活动，丰富了校园文化生活。',
                    content: '为期一周的"匠心筑梦"校园文化节于近日圆满落幕。本次文化节以"传承工匠精神，筑梦技能报国"为主题，开展了技能展示、文化讲座、文艺演出、体育竞赛、社团展演等30余项活动，吸引了全校师生积极参与。文化节期间，各二级学院结合专业特色，开展了形式多样的技能展示活动，如智能制造学院的机器人表演、信息技术学院的程序设计竞赛、艺术设计学院的学生作品展等。此外，学校还邀请了行业专家、优秀校友举办专题讲座，分享行业动态和职业发展经验。',
                    date: '2023-10-28',
                    author: '学生工作处',
                    category: 'campus',
                    image: 'img/2.jpeg',
                    views: 742,
                    tags: ['文化节', '校园活动', '学生活动']
                },
                {
                    id: 5,
                    title: '智能制造学院校企合作取得新突破',
                    summary: '智能制造学院与华为技术有限公司签署校企合作协议，共建"智能制造人才培养基地"，培养工业互联网领域的高素质人才。',
                    content: '智能制造学院与华为技术有限公司签署校企合作协议，共建"智能制造人才培养基地"。根据协议，双方将在人才培养、师资培训、课程开发、实训基地建设等方面开展深度合作。华为公司将投入价值500万元的设备和软件，支持基地建设，并派遣技术专家参与教学和实训指导。基地将聚焦工业互联网、智能制造等领域，培养适应产业发展需求的高素质技术技能人才。这是我校深化产教融合、服务区域经济发展的重要举措，将有力提升相关专业的人才培养质量。',
                    date: '2023-10-20',
                    author: '智能制造学院',
                    category: 'research',
                    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
                    views: 689,
                    tags: ['校企合作', '智能制造', '人才培养']
                },
                {
                    id: 6,
                    title: '学校开展消防安全培训演练',
                    summary: '学校组织师生开展消防安全培训演练，提高师生的消防安全意识和自救互救能力，营造安全稳定的校园环境。',
                    content: '为增强师生消防安全意识，提高自救互救能力，学校组织开展了消防安全培训演练活动。活动包括消防安全知识讲座、灭火器使用培训、应急疏散演练等环节。在消防安全知识讲座中，消防专家详细讲解了火灾预防、初期火灾扑救、火场逃生等知识。在实操环节，师生们学习了灭火器的正确使用方法，并进行了实际操作。应急疏散演练模拟了教学楼发生火灾的情景，师生们按照预定路线有序疏散到安全区域。本次活动提高了师生的消防安全意识和应急处理能力，为营造安全稳定的校园环境奠定了基础。',
                    date: '2023-10-15',
                    author: '保卫处',
                    category: 'campus',
                    image: 'https://images.unsplash.com/photo-1544099858-75feeb57f01b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
                    views: 532,
                    tags: ['安全演练', '消防安全', '校园安全']
                }
            ],
            notices: [
                {
                    id: 1,
                    title: '关于2023-2024学年第一学期期末考试安排的通知',
                    date: '2023-11-16',
                    department: '教务处',
                    important: true
                },
                {
                    id: 2,
                    title: '图书馆新进电子资源开通使用的通知',
                    date: '2023-11-14',
                    department: '图书馆',
                    important: false
                },
                {
                    id: 3,
                    title: '关于举办"人工智能与职业教育"讲座的通知',
                    date: '2023-11-12',
                    department: '科研处',
                    important: false
                },
                {
                    id: 4,
                    title: '校园网升级维护通知（11月15日0:00-6:00）',
                    date: '2023-11-10',
                    department: '信息中心',
                    important: true
                },
                {
                    id: 5,
                    title: '关于申报2024年度校级科研项目的通知',
                    date: '2023-11-08',
                    department: '科研处',
                    important: false
                },
                {
                    id: 6,
                    title: '学生公寓热水系统维护通知',
                    date: '2023-11-05',
                    department: '后勤处',
                    important: false
                }
            ],
            events: [
                {
                    id: 1,
                    title: '职业生涯规划讲座',
                    date: '2023-11-20',
                    time: '14:30-16:30',
                    location: '学术报告厅',
                    category: '学术讲座',
                    description: '邀请知名企业HR总监分享职业生涯规划经验'
                },
                {
                    id: 2,
                    title: '校园开放日',
                    date: '2023-11-22',
                    time: '全天',
                    location: '各校区',
                    category: '校园活动',
                    description: '面向社会公众开放校园，展示办学成果'
                },
                {
                    id: 3,
                    title: '技能竞赛校级选拔赛',
                    date: '2023-11-25',
                    time: '9:00-17:00',
                    location: '实训中心',
                    category: '技能竞赛',
                    description: '选拔优秀选手参加省级技能大赛'
                },
                {
                    id: 4,
                    title: '校园歌手大赛决赛',
                    date: '2023-11-28',
                    time: '19:00-21:00',
                    location: '学生活动中心',
                    category: '文体活动',
                    description: '校园文化艺术节系列活动之一'
                }
            ],
            departments: [
                {
                    id: 1,
                    name: '智能制造学院',
                    description: '培养智能制造领域的高素质技术技能人才，设有工业机器人技术、机电一体化技术、数控技术等专业。',
                    students: 2200,
                    teachers: 85,
                    majors: 6,
                    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
                },
                {
                    id: 2,
                    name: '信息技术学院',
                    description: '培养信息技术领域的高素质技术技能人才，设有软件技术、大数据技术、人工智能技术应用等专业。',
                    students: 1800,
                    teachers: 72,
                    majors: 5,
                    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
                },
                {
                    id: 3,
                    name: '商贸与旅游学院',
                    description: '培养现代商贸和旅游服务领域的高素质技术技能人才，设有电子商务、物流管理、旅游管理等专业。',
                    students: 1600,
                    teachers: 65,
                    majors: 5,
                    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
                },
                {
                    id: 4,
                    name: '艺术设计学院',
                    description: '培养创意设计领域的高素质技术技能人才，设有服装与服饰设计、环境艺术设计、数字媒体艺术设计等专业。',
                    students: 1400,
                    teachers: 58,
                    majors: 4,
                    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
                }
            ],
            comments: [
                {
                    id: 1,
                    newsId: 1,
                    author: '张三',
                    date: '2023-11-16 10:30',
                    content: '招聘会组织得很好，企业质量很高，我已经收到了两家企业的面试通知。'
                },
                {
                    id: 2,
                    newsId: 1,
                    author: '李四',
                    date: '2023-11-16 14:20',
                    content: '希望学校多举办这类招聘活动，为我们毕业生提供更多就业机会。'
                },
                {
                    id: 3,
                    newsId: 2,
                    author: '王五',
                    date: '2023-11-11 09:15',
                    content: '祝贺获奖同学！你们是学校的骄傲！'
                }
            ]
        };

        // 页面初始化
        document.addEventListener('DOMContentLoaded', function() {
            // 初始化当前年份
            document.getElementById('currentYear').textContent = new Date().getFullYear();
            
            // 初始化统计数据动画
            animateCounters();
            
            // 加载首页新闻
            loadHomeNews();
            
            // 加载首页通知
            loadHomeNotices();
            
            // 初始化日历
            initCalendar();
            
            // 设置导航事件
            setupNavigation();
            
            // 设置搜索功能
            setupSearch();
            
            // 设置登录/注册表单
            setupForms();
            
            // 设置新闻分类筛选
            setupNewsFilter();
        });

        // 统计数据动画
        function animateCounters() {
            const counters = [
                { id: 'studentCount', target: 15234, duration: 2000 },
                { id: 'teacherCount', target: 823, duration: 2000 },
                { id: 'majorCount', target: 42, duration: 1500 },
                { id: 'labCount', target: 156, duration: 1500 }
            ];
            
            counters.forEach(counter => {
                const element = document.getElementById(counter.id);
                if (!element) return;
                
                let current = 0;
                const increment = counter.target / (counter.duration / 16); // 60fps
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= counter.target) {
                        current = counter.target;
                        clearInterval(timer);
                    }
                    element.textContent = Math.floor(current).toLocaleString();
                }, 16);
            });
        }

        // 加载首页新闻
        function loadHomeNews() {
            const container = document.getElementById('newsContainer');
            if (!container) return;
            
            container.innerHTML = '';
            
            // 显示前4条新闻
            appData.news.slice(0, 4).forEach(news => {
                const categoryMap = {
                    'important': '要闻',
                    'teaching': '教学',
                    'campus': '校园',
                    'research': '科研',
                    'student': '学生'
                };
                
                const categoryText = categoryMap[news.category] || '新闻';
                
                const newsCard = `
                    <div class="col-md-6">
                        <div class="card news-card" data-news-id="${news.id}">
                            <div class="position-relative">
                                <img src="${news.image}" class="card-img-top" alt="${news.title}">
                                <div class="card-badge">${categoryText}</div>
                            </div>
                            <div class="card-body">
                                <h5 class="card-title">${news.title}</h5>
                                <p class="card-text text-muted">${news.summary}</p>
                                <div class="d-flex justify-content-between align-items-center">
                                    <small class="text-muted"><i class="bi bi-calendar"></i> ${news.date}</small>
                                    <button class="btn btn-sm btn-outline-primary view-news-btn" data-news-id="${news.id}">阅读更多</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                
                container.innerHTML += newsCard;
            });
            
            // 为新闻卡片添加点击事件
            document.querySelectorAll('.view-news-btn').forEach(button => {
                button.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const newsId = parseInt(this.getAttribute('data-news-id'));
                    showNewsDetail(newsId);
                });
            });
            
            // 为整个新闻卡片添加点击事件
            document.querySelectorAll('.news-card').forEach(card => {
                card.addEventListener('click', function() {
                    const newsId = parseInt(this.getAttribute('data-news-id'));
                    showNewsDetail(newsId);
                });
            });
        }

        // 加载首页通知
        function loadHomeNotices() {
            const container = document.getElementById('noticeList');
            if (!container) return;
            
            container.innerHTML = '';
            
            // 更新通知数量
            document.getElementById('noticeCount').textContent = appData.notices.length;
            
            // 显示前5条通知
            appData.notices.slice(0, 5).forEach(notice => {
                const importantIcon = notice.important ? '<i class="bi bi-exclamation-circle text-danger me-1"></i>' : '';
                
                const noticeItem = `
                    <li>
                        <div class="notice-date">${notice.date}</div>
                        <a href="#" class="fw-bold view-notice" data-notice-id="${notice.id}">${importantIcon}${notice.title}</a>
                    </li>
                `;
                
                container.innerHTML += noticeItem;
            });
            
            // 为通知链接添加点击事件
            document.querySelectorAll('.view-notice').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const noticeId = parseInt(this.getAttribute('data-notice-id'));
                    // 这里可以添加查看通知详情的功能
                    alert(`查看通知详情 ID: ${noticeId}`);
                });
            });
        }

        // 初始化日历
        function initCalendar() {
            const calendarDays = document.getElementById('calendarDays');
            if (!calendarDays) return;
            
            const today = new Date();
            const currentMonth = today.getMonth();
            const currentYear = today.getFullYear();
            
            // 设置当前月份和年份
            const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
            document.querySelector('.calendar-header h5').textContent = `${currentYear}年${monthNames[currentMonth]}`;
            
            // 获取当月第一天
            const firstDay = new Date(currentYear, currentMonth, 1);
            // 获取当月最后一天
            const lastDay = new Date(currentYear, currentMonth + 1, 0);
            // 获取当月天数
            const daysInMonth = lastDay.getDate();
            // 获取当月第一天是星期几（0 = 星期日）
            const firstDayIndex = firstDay.getDay();
            
            // 清空日历
            calendarDays.innerHTML = '';
            
            // 添加空白日期（上个月）
            for (let i = 0; i < firstDayIndex; i++) {
                const emptyDay = document.createElement('div');
                emptyDay.className = 'calendar-day';
                calendarDays.appendChild(emptyDay);
            }
            
            // 添加当月日期
            const eventDates = ['2023-11-15', '2023-11-20', '2023-11-22', '2023-11-25'];
            
            for (let i = 1; i <= daysInMonth; i++) {
                const day = document.createElement('div');
                day.className = 'calendar-day';
                day.textContent = i;
                
                // 检查是否为今天
                if (i === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
                    day.classList.add('today');
                }
                
                // 检查是否有活动
                const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
                if (eventDates.includes(dateStr)) {
                    day.classList.add('event');
                    day.title = '有校园活动';
                }
                
                calendarDays.appendChild(day);
            }
            
            // 添加上一月/下一月按钮事件
            document.getElementById('prevMonth')?.addEventListener('click', function() {
                // 这里可以添加上一月的逻辑
                alert('切换到上一个月');
            });
            
            document.getElementById('nextMonth')?.addEventListener('click', function() {
                // 这里可以添加下一月的逻辑
                alert('切换到下一个月');
            });
        }

        // 设置导航
        function setupNavigation() {
            // 导航链接点击事件
            document.querySelectorAll('.nav-link, .breadcrumb a, .dropdown-item').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const page = this.getAttribute('data-page');
                    if (page) {
                        showPage(page);
                        
                        // 更新导航栏活动状态
                        document.querySelectorAll('.nav-link').forEach(navLink => {
                            navLink.classList.remove('active');
                        });
                        
                        // 如果点击的是导航栏链接
                        if (this.classList.contains('nav-link')) {
                            this.classList.add('active');
                        }
                    }
                    
                    // 如果是院系详情链接
                    const deptId = this.getAttribute('data-dept');
                    if (deptId) {
                        showDepartmentDetail(parseInt(deptId));
                    }
                    
                    // 如果是新闻详情链接
                    const newsId = this.getAttribute('data-id');
                    if (newsId) {
                        showNewsDetail(parseInt(newsId));
                    }
                });
            });
            
            // 热门新闻点击事件
            document.querySelectorAll('.list-group-item[data-page="news-detail"]').forEach(item => {
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    const newsId = parseInt(this.getAttribute('data-id'));
                    showNewsDetail(newsId);
                });
            });
        }

        // 显示页面
        function showPage(pageName) {
            // 隐藏所有页面
            document.querySelectorAll('.page-content').forEach(page => {
                page.classList.remove('active');
            });
            
            // 显示目标页面
            const targetPage = document.getElementById(`${pageName}-page`);
            if (targetPage) {
                targetPage.classList.add('active');
                appData.currentPage = pageName;
                
                // 加载页面特定内容
                switch(pageName) {
                    case 'news':
                        loadNewsPage();
                        break;
                    case 'notices':
                        loadNoticesPage();
                        break;
                    case 'events':
                        loadEventsPage();
                        break;
                    case 'departments':
                        loadDepartmentsPage();
                        break;
                    case 'about':
                        // 关于我们页面不需要额外加载
                        break;
                    case 'home':
                        // 首页已经在初始化时加载
                        break;
                }
            }
        }

        // 加载新闻页面
        function loadNewsPage() {
            const container = document.getElementById('newsListPage');
            if (!container) return;
            
            container.innerHTML = '';
            
            appData.news.forEach(news => {
                const categoryMap = {
                    'important': '要闻',
                    'teaching': '教学',
                    'campus': '校园',
                    'research': '科研',
                    'student': '学生'
                };
                
                const categoryText = categoryMap[news.category] || '新闻';
                
                const newsCard = `
                    <div class="col-md-6 col-lg-4 mb-4">
                        <div class="card news-card" data-news-id="${news.id}">
                            <div class="position-relative">
                                <img src="${news.image}" class="card-img-top" alt="${news.title}">
                                <div class="card-badge">${categoryText}</div>
                            </div>
                            <div class="card-body">
                                <h5 class="card-title">${news.title}</h5>
                                <p class="card-text text-muted">${news.summary}</p>
                                <div class="d-flex justify-content-between align-items-center">
                                    <small class="text-muted"><i class="bi bi-eye"></i> ${news.views}</small>
                                    <button class="btn btn-sm btn-outline-primary view-news-btn" data-news-id="${news.id}">阅读更多</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                
                container.innerHTML += newsCard;
            });
            
            // 为新闻卡片添加点击事件
            setupNewsCardEvents();
        }

        // 加载通知页面
        function loadNoticesPage() {
            const container = document.getElementById('noticeListPage');
            if (!container) return;
            
            container.innerHTML = '';
            
            appData.notices.forEach(notice => {
                const importantIcon = notice.important ? '<i class="bi bi-exclamation-circle text-danger me-2"></i>' : '';
                
                const noticeItem = `
                    <div class="search-result-item">
                        <h5>${importantIcon}<a href="#" class="text-decoration-none view-notice-page" data-notice-id="${notice.id}">${notice.title}</a></h5>
                        <div class="d-flex justify-content-between">
                            <small class="text-muted"><i class="bi bi-calendar"></i> ${notice.date}</small>
                            <small class="text-muted"><i class="bi bi-building"></i> ${notice.department}</small>
                        </div>
                    </div>
                `;
                
                container.innerHTML += noticeItem;
            });
            
            // 为通知链接添加点击事件
            document.querySelectorAll('.view-notice-page').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const noticeId = parseInt(this.getAttribute('data-notice-id'));
                    // 这里可以添加查看通知详情的功能
                    alert(`查看通知详情 ID: ${noticeId}\n标题: ${appData.notices.find(n => n.id === noticeId)?.title}`);
                });
            });
        }

        // 加载活动页面
        function loadEventsPage() {
            // 加载近期活动
            const container = document.getElementById('upcomingEvents');
            if (!container) return;
            
            container.innerHTML = '';
            
            appData.events.forEach(event => {
                const eventItem = `
                    <div class="event-item">
                        <h5>${event.title}</h5>
                        <p class="mb-1">${event.description}</p>
                        <div class="d-flex justify-content-between">
                            <small><i class="bi bi-calendar"></i> ${event.date} ${event.time}</small>
                            <small><i class="bi bi-geo-alt"></i> ${event.location}</small>
                        </div>
                        <div class="mt-2">
                            <span class="badge bg-primary">${event.category}</span>
                            <button class="btn btn-sm btn-outline-primary float-end">我要报名</button>
                        </div>
                    </div>
                `;
                
                container.innerHTML += eventItem;
            });
        }

        // 加载院系页面
        function loadDepartmentsPage() {
            const container = document.querySelector('#departments-page .row.g-4');
            if (!container) return;
            
            container.innerHTML = '';
            
            appData.departments.forEach(dept => {
                const deptCard = `
                    <div class="col-md-6 col-lg-3">
                        <div class="card department-card">
                            <img src="${dept.image}" class="card-img-top" alt="${dept.name}" style="height: 150px; object-fit: cover;">
                            <div class="card-body">
                                <h5 class="card-title">${dept.name}</h5>
                                <p class="card-text text-muted">${dept.description.substring(0, 80)}...</p>
                                <div class="row text-center mt-3">
                                    <div class="col-4">
                                        <div class="fw-bold text-primary">${dept.students}</div>
                                        <small>学生</small>
                                    </div>
                                    <div class="col-4">
                                        <div class="fw-bold text-primary">${dept.teachers}</div>
                                        <small>教师</small>
                                    </div>
                                    <div class="col-4">
                                        <div class="fw-bold text-primary">${dept.majors}</div>
                                        <small>专业</small>
                                    </div>
                                </div>
                                <div class="text-center mt-3">
                                    <button class="btn btn-outline-primary btn-sm view-dept-btn" data-dept-id="${dept.id}">查看详情</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                
                container.innerHTML += deptCard;
            });
            
            // 为院系详情按钮添加点击事件
            document.querySelectorAll('.view-dept-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const deptId = parseInt(this.getAttribute('data-dept-id'));
                    showDepartmentDetail(deptId);
                });
            });
        }

        // 显示院系详情
        function showDepartmentDetail(deptId) {
            const dept = appData.departments.find(d => d.id === deptId);
            if (!dept) return;
            
            showPage('department-detail');
            
            // 更新面包屑导航
            document.getElementById('dept-name').textContent = dept.name;
            
            // 加载院系详情
            const container = document.getElementById('departmentDetail');
            if (!container) return;
            
            container.innerHTML = `
                <div class="news-detail">
                    <h2 class="mb-4">${dept.name}</h2>
                    
                    <div class="mb-4">
                        <img src="${dept.image}" class="img-fluid rounded mb-4" alt="${dept.name}" style="max-height: 400px; width: 100%; object-fit: cover;">
                        
                        <h4 class="mb-3">院系简介</h4>
                        <p>${dept.description}</p>
                        
                        <div class="row mt-4 mb-4">
                            <div class="col-md-3 col-6 text-center">
                                <div class="stat-card">
                                    <div class="stat-number">${dept.students}</div>
                                    <div class="stat-label">在校学生</div>
                                </div>
                            </div>
                            <div class="col-md-3 col-6 text-center">
                                <div class="stat-card">
                                    <div class="stat-number">${dept.teachers}</div>
                                    <div class="stat-label">专任教师</div>
                                </div>
                            </div>
                            <div class="col-md-3 col-6 text-center">
                                <div class="stat-card">
                                    <div class="stat-number">${dept.majors}</div>
                                    <div class="stat-label">专业数量</div>
                                </div>
                            </div>
                            <div class="col-md-3 col-6 text-center">
                                <div class="stat-card">
                                    <div class="stat-number">${Math.floor(dept.students / dept.teachers)}</div>
                                    <div class="stat-label">师生比例</div>
                                </div>
                            </div>
                        </div>
                        
                        <h4 class="mb-3">专业设置</h4>
                        <div class="row">
                            <div class="col-md-6">
                                <ul>
                                    <li>专业 1</li>
                                    <li>专业 2</li>
                                    <li>专业 3</li>
                                </ul>
                            </div>
                            <div class="col-md-6">
                                <ul>
                                    <li>专业 4</li>
                                    <li>专业 5</li>
                                    <li>专业 6</li>
                                </ul>
                            </div>
                        </div>
                        
                        <h4 class="mb-3 mt-4">师资力量</h4>
                        <p>学院拥有一支结构合理、素质优良的师资队伍，其中教授XX人，副教授XX人，博士XX人，硕士XX人。多名教师获得省级教学名师、省级技术能手等荣誉称号。</p>
                        
                        <h4 class="mb-3 mt-4">实训条件</h4>
                        <p>学院建有先进的实训基地，拥有XX个专业实训室，设备总值XX万元。与XX家企业建立深度合作关系，共建校外实训基地XX个。</p>
                        
                        <h4 class="mb-3 mt-4">就业情况</h4>
                        <p>近年来，学院毕业生就业率保持在98%以上，就业质量稳步提升。毕业生主要就业于XX、XX等行业，深受用人单位好评。</p>
                    </div>
                </div>
            `;
        }

        // 显示新闻详情
        function showNewsDetail(newsId) {
            const news = appData.news.find(n => n.id === newsId);
            if (!news) return;
            
            showPage('news-detail');
            
            // 更新面包屑导航
            document.getElementById('news-detail-title').textContent = news.title.substring(0, 20) + '...';
            
            // 更新新闻详情
            document.getElementById('newsTitle').textContent = news.title;
            document.getElementById('newsDate').textContent = `发布日期：${news.date}`;
            document.getElementById('newsAuthor').textContent = `发布部门：${news.author}`;
            document.getElementById('newsViews').textContent = `浏览次数：${news.views}`;
            
            const categoryMap = {
                'important': '要闻',
                'teaching': '教学',
                'campus': '校园',
                'research': '科研',
                'student': '学生'
            };
            
            document.getElementById('newsCategory').textContent = `分类：${categoryMap[news.category] || '新闻'}`;
            
            // 更新新闻内容
            const newsContent = document.getElementById('newsContent');
            newsContent.innerHTML = `
                <div class="mb-4">
                    <img src="${news.image}" class="img-fluid rounded mb-4" alt="${news.title}" style="max-height: 400px; width: 100%; object-fit: cover;">
                </div>
                <p>${news.content}</p>
                
                <div class="mt-4">
                    <strong>标签：</strong>
                    ${news.tags.map(tag => `<span class="tag tag-primary">${tag}</span>`).join('')}
                </div>
            `;
            
            // 加载相关新闻
            loadRelatedNews(newsId);
            
            // 加载评论
            loadComments(newsId);
        }

        // 加载相关新闻
        function loadRelatedNews(currentNewsId) {
            const container = document.getElementById('relatedNews');
            if (!container) return;
            
            container.innerHTML = '';
            
            // 获取当前新闻的类别
            const currentNews = appData.news.find(n => n.id === currentNewsId);
            if (!currentNews) return;
            
            // 查找同类别的前3条新闻（排除当前新闻）
            const relatedNews = appData.news
                .filter(n => n.id !== currentNewsId && n.category === currentNews.category)
                .slice(0, 3);
            
            if (relatedNews.length === 0) {
                // 如果没有同类别新闻，显示最新新闻
                appData.news
                    .filter(n => n.id !== currentNewsId)
                    .slice(0, 3)
                    .forEach(news => {
                        const newsCard = `
                            <div class="col-md-4">
                                <div class="card h-100">
                                    <img src="${news.image}" class="card-img-top" alt="${news.title}" style="height: 120px; object-fit: cover;">
                                    <div class="card-body">
                                        <h6 class="card-title">${news.title}</h6>
                                        <button class="btn btn-sm btn-outline-primary mt-2 view-related-news" data-news-id="${news.id}">查看详情</button>
                                    </div>
                                </div>
                            </div>
                        `;
                        container.innerHTML += newsCard;
                    });
            } else {
                relatedNews.forEach(news => {
                    const newsCard = `
                        <div class="col-md-4">
                            <div class="card h-100">
                                <img src="${news.image}" class="card-img-top" alt="${news.title}" style="height: 120px; object-fit: cover;">
                                <div class="card-body">
                                    <h6 class="card-title">${news.title}</h6>
                                    <button class="btn btn-sm btn-outline-primary mt-2 view-related-news" data-news-id="${news.id}">查看详情</button>
                                </div>
                            </div>
                        </div>
                    `;
                    container.innerHTML += newsCard;
                });
            }
            
            // 为相关新闻按钮添加点击事件
            document.querySelectorAll('.view-related-news').forEach(button => {
                button.addEventListener('click', function() {
                    const newsId = parseInt(this.getAttribute('data-news-id'));
                    showNewsDetail(newsId);
                });
            });
        }

        // 加载评论
        function loadComments(newsId) {
            const container = document.getElementById('commentsList');
            if (!container) return;
            
            container.innerHTML = '';
            
            // 获取当前新闻的评论
            const comments = appData.comments.filter(c => c.newsId === newsId);
            
            if (comments.length === 0) {
                container.innerHTML = '<p class="text-muted text-center">暂无评论，快来发表第一条评论吧！</p>';
                return;
            }
            
            comments.forEach(comment => {
                const commentItem = `
                    <div class="comment-item">
                        <div class="d-flex justify-content-between">
                            <strong>${comment.author}</strong>
                            <small class="text-muted">${comment.date}</small>
                        </div>
                        <p class="mb-0 mt-2">${comment.content}</p>
                    </div>
                `;
                container.innerHTML += commentItem;
            });
        }

        // 设置搜索功能
        function setupSearch() {
            const searchInput = document.getElementById('searchInput');
            if (!searchInput) return;
            
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    performSearch(this.value);
                }
            });
            
            // 搜索按钮（如果有的话）
            document.querySelector('.search-icon')?.addEventListener('click', function() {
                performSearch(searchInput.value);
            });
        }

        // 执行搜索
        function performSearch(query) {
            if (!query.trim()) return;
            
            showPage('search');
            
            // 更新搜索关键词
            document.getElementById('searchKeyword').textContent = query;
            
            // 执行搜索（这里简单模拟）
            const searchResults = document.getElementById('searchResults');
            searchResults.innerHTML = '';
            
            // 在新闻中搜索
            const newsResults = appData.news.filter(news => 
                news.title.toLowerCase().includes(query.toLowerCase()) || 
                news.summary.toLowerCase().includes(query.toLowerCase()) ||
                news.content.toLowerCase().includes(query.toLowerCase())
            );
            
            // 在通知中搜索
            const noticeResults = appData.notices.filter(notice => 
                notice.title.toLowerCase().includes(query.toLowerCase())
            );
            
            const totalResults = newsResults.length + noticeResults.length;
            document.getElementById('searchCount').textContent = totalResults;
            
            if (totalResults === 0) {
                searchResults.innerHTML = '<p class="text-muted text-center">没有找到相关结果，请尝试其他关键词。</p>';
                return;
            }
            
            // 显示新闻结果
            if (newsResults.length > 0) {
                searchResults.innerHTML += '<h5 class="mt-4">相关新闻</h5>';
                
                newsResults.forEach(news => {
                    const resultItem = `
                        <div class="search-result-item">
                            <h5><a href="#" class="text-decoration-none view-search-news" data-news-id="${news.id}">${news.title}</a></h5>
                            <p class="mb-1">${news.summary}</p>
                            <div class="d-flex justify-content-between">
                                <small class="text-muted"><i class="bi bi-calendar"></i> ${news.date}</small>
                                <small class="text-muted"><i class="bi bi-eye"></i> ${news.views} 次浏览</small>
                            </div>
                        </div>
                    `;
                    searchResults.innerHTML += resultItem;
                });
            }
            
            // 显示通知结果
            if (noticeResults.length > 0) {
                searchResults.innerHTML += '<h5 class="mt-4">相关通知</h5>';
                
                noticeResults.forEach(notice => {
                    const importantIcon = notice.important ? '<i class="bi bi-exclamation-circle text-danger me-1"></i>' : '';
                    
                    const resultItem = `
                        <div class="search-result-item">
                            <h5>${importantIcon}<a href="#" class="text-decoration-none view-search-notice" data-notice-id="${notice.id}">${notice.title}</a></h5>
                            <div class="d-flex justify-content-between">
                                <small class="text-muted"><i class="bi bi-calendar"></i> ${notice.date}</small>
                                <small class="text-muted"><i class="bi bi-building"></i> ${notice.department}</small>
                            </div>
                        </div>
                    `;
                    searchResults.innerHTML += resultItem;
                });
            }
            
            // 为搜索结果添加点击事件
            document.querySelectorAll('.view-search-news').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const newsId = parseInt(this.getAttribute('data-news-id'));
                    showNewsDetail(newsId);
                });
            });
            
            document.querySelectorAll('.view-search-notice').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const noticeId = parseInt(this.getAttribute('data-notice-id'));
                    // 这里可以添加查看通知详情的功能
                    alert(`查看通知详情 ID: ${noticeId}`);
                });
            });
        }

        // 设置新闻分类筛选
        function setupNewsFilter() {
            document.querySelectorAll('[data-category]').forEach(button => {
                button.addEventListener('click', function() {
                    // 更新按钮状态
                    document.querySelectorAll('[data-category]').forEach(btn => {
                        btn.classList.remove('active');
                    });
                    this.classList.add('active');
                    
                    const category = this.getAttribute('data-category');
                    filterNewsByCategory(category);
                });
            });
        }

        // 按分类筛选新闻
        function filterNewsByCategory(category) {
            const container = document.getElementById('newsListPage');
            if (!container) return;
            
            container.innerHTML = '';
            
            let filteredNews = appData.news;
            
            if (category !== 'all') {
                filteredNews = appData.news.filter(news => news.category === category);
            }
            
            if (filteredNews.length === 0) {
                container.innerHTML = '<div class="col-12"><p class="text-muted text-center">该分类下暂无新闻</p></div>';
                return;
            }
            
            filteredNews.forEach(news => {
                const categoryMap = {
                    'important': '要闻',
                    'teaching': '教学',
                    'campus': '校园',
                    'research': '科研',
                    'student': '学生'
                };
                
                const categoryText = categoryMap[news.category] || '新闻';
                
                const newsCard = `
                    <div class="col-md-6 col-lg-4 mb-4">
                        <div class="card news-card" data-news-id="${news.id}">
                            <div class="position-relative">
                                <img src="${news.image}" class="card-img-top" alt="${news.title}">
                                <div class="card-badge">${categoryText}</div>
                            </div>
                            <div class="card-body">
                                <h5 class="card-title">${news.title}</h5>
                                <p class="card-text text-muted">${news.summary}</p>
                                <div class="d-flex justify-content-between align-items-center">
                                    <small class="text-muted"><i class="bi bi-eye"></i> ${news.views}</small>
                                    <button class="btn btn-sm btn-outline-primary view-news-btn" data-news-id="${news.id}">阅读更多</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                
                container.innerHTML += newsCard;
            });
            
            // 为新闻卡片添加点击事件
            setupNewsCardEvents();
        }

        // 设置新闻卡片事件
        function setupNewsCardEvents() {
            document.querySelectorAll('.view-news-btn').forEach(button => {
                button.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const newsId = parseInt(this.getAttribute('data-news-id'));
                    showNewsDetail(newsId);
                });
            });
            
            document.querySelectorAll('.news-card').forEach(card => {
                card.addEventListener('click', function() {
                    const newsId = parseInt(this.getAttribute('data-news-id'));
                    showNewsDetail(newsId);
                });
            });
        }

        // 设置表单
        function setupForms() {
            // 登录表单
            const loginForm = document.getElementById('loginForm');
            if (loginForm) {
                loginForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const username = document.getElementById('loginUsername').value;
                    const password = document.getElementById('loginPassword').value;
                    
                    // 简单验证
                    if (username && password) {
                        // 模拟登录成功
                        appData.currentUser = {
                            username: username,
                            name: '测试用户'
                        };
                        
                        // 关闭模态框
                        const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
                        loginModal.hide();
                        
                        // 显示登录成功消息
                        alert(`登录成功！欢迎 ${username}`);
                        
                        // 更新界面（这里可以添加更多登录后的界面更新）
                        document.querySelector('.btn-outline-light').innerHTML = '<i class="bi bi-person"></i> ' + username;
                    } else {
                        alert('请输入用户名和密码');
                    }
                });
            }
            
            // 注册表单
            const registerForm = document.getElementById('registerForm');
            if (registerForm) {
                registerForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const firstName = document.getElementById('registerFirstName').value;
                    const lastName = document.getElementById('registerLastName').value;
                    const email = document.getElementById('registerEmail').value;
                    const username = document.getElementById('registerUsername').value;
                    const password = document.getElementById('registerPassword').value;
                    const confirmPassword = document.getElementById('registerConfirmPassword').value;
                    
                    // 简单验证
                    if (password !== confirmPassword) {
                        alert('两次输入的密码不一致');
                        return;
                    }
                    
                    if (!document.getElementById('agreeTerms').checked) {
                        alert('请同意服务条款');
                        return;
                    }
                    
                    // 模拟注册成功
                    appData.currentUser = {
                        username: username,
                        name: `${firstName} ${lastName}`,
                        email: email
                    };
                    
                    // 关闭模态框
                    const registerModal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
                    registerModal.hide();
                    
                    // 显示注册成功消息
                    alert(`注册成功！欢迎 ${firstName} ${lastName}`);
                    
                    // 更新界面
                    document.querySelector('.btn-outline-light').innerHTML = '<i class="bi bi-person"></i> ' + username;
                });
            }
            
            // 评论表单
            const commentButton = document.getElementById('submitComment');
            if (commentButton) {
                commentButton.addEventListener('click', function() {
                    const commentText = document.getElementById('commentText').value;
                    
                    if (!commentText.trim()) {
                        alert('请输入评论内容');
                        return;
                    }
                    
                    if (!appData.currentUser) {
                        alert('请先登录后再发表评论');
                        return;
                    }
                    
                    // 获取当前新闻ID
                    const currentNewsId = parseInt(document.querySelector('.news-detail')?.getAttribute('data-news-id') || '1');
                    
                    // 添加新评论
                    const newComment = {
                        id: appData.comments.length + 1,
                        newsId: currentNewsId,
                        author: appData.currentUser.name || appData.currentUser.username,
                        date: new Date().toLocaleString('zh-CN'),
                        content: commentText
                    };
                    
                    appData.comments.push(newComment);
                    
                    // 清空评论框
                    document.getElementById('commentText').value = '';
                    
                    // 重新加载评论
                    loadComments(currentNewsId);
                    
                    alert('评论发表成功！');
                });
            }
        }