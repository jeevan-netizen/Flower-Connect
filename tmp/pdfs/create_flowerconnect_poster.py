from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, Color
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_CENTER
from reportlab.pdfbase.pdfmetrics import stringWidth


OUT = r"C:\Projects\FlowerConnect\output\pdf\flowerconnect-project-poster.pdf"
W, H = 1000, 920

PAPER = HexColor("#fbf8f1")
PANEL = HexColor("#fffdf9")
INK = HexColor("#27251f")
MUTED = HexColor("#69665e")
RED = HexColor("#c83d50")
ROSE = HexColor("#f5e7e5")
GREEN = HexColor("#455b4d")
GREEN_PALE = HexColor("#edf1eb")
BORDER = HexColor("#d9cfc3")
GOLD = HexColor("#eee4d2")

styles = {
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=9.4, leading=13.1,
                            textColor=INK, alignment=TA_LEFT, spaceAfter=0),
    "small": ParagraphStyle("small", fontName="Helvetica", fontSize=8.1, leading=10.5,
                             textColor=INK, alignment=TA_LEFT, spaceAfter=0),
    "tiny": ParagraphStyle("tiny", fontName="Helvetica", fontSize=7.1, leading=9.0,
                            textColor=MUTED, alignment=TA_LEFT, spaceAfter=0),
    "center": ParagraphStyle("center", fontName="Helvetica", fontSize=8.2, leading=10.2,
                             textColor=INK, alignment=TA_CENTER, spaceAfter=0),
}


def paragraph(c, text, x, top, width, style="body", max_height=500):
    p = Paragraph(text, styles[style])
    _, height = p.wrap(width, max_height)
    p.drawOn(c, x, top - height)
    return top - height


def section(c, x, top, width, height, title, number=None):
    y = top - height
    c.setFillColor(PANEL)
    c.setStrokeColor(BORDER)
    c.setLineWidth(0.8)
    c.roundRect(x, y, width, height, 9, fill=1, stroke=1)
    c.setFillColor(RED)
    c.setFont("Helvetica-Bold", 14)
    label = f"{number}. {title}" if number else title
    c.drawString(x + 15, top - 24, label)
    c.setStrokeColor(ROSE)
    c.setLineWidth(2)
    c.line(x + 15, top - 33, x + width - 15, top - 33)
    return y + height - 45


def bullet(c, text, x, top, width, style="small", color=RED, gap=5):
    c.setFillColor(color)
    c.circle(x + 3, top - 5, 2.1, fill=1, stroke=0)
    return paragraph(c, text, x + 12, top, width - 12, style) - gap


def arrow(c, x1, y, x2, color=GREEN):
    c.setStrokeColor(color)
    c.setFillColor(color)
    c.setLineWidth(1.2)
    c.line(x1, y, x2 - 5, y)
    c.line(x2 - 5, y, x2 - 9, y + 3)
    c.line(x2 - 5, y, x2 - 9, y - 3)


def node(c, x, y, w, h, title, subtitle="", fill=GREEN_PALE, title_size=8.4):
    c.setFillColor(fill)
    c.setStrokeColor(BORDER)
    c.setLineWidth(0.7)
    c.roundRect(x, y, w, h, 6, fill=1, stroke=1)
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", title_size)
    c.drawCentredString(x + w / 2, y + h - 13, title)
    if subtitle:
        c.setFillColor(MUTED)
        c.setFont("Helvetica", 6.7)
        c.drawCentredString(x + w / 2, y + 8, subtitle)


def draw_poster():
    c = canvas.Canvas(OUT, pagesize=(W, H), pageCompression=1)
    c.setTitle("FlowerConnect Project Poster")
    c.setAuthor("FlowerConnect project overview")

    c.setFillColor(PAPER)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    c.setStrokeColor(BORDER)
    c.setLineWidth(1)
    c.rect(10, 10, W - 20, H - 20, fill=0, stroke=1)

    # Header
    c.setFillColor(GREEN)
    c.setFont("Times-Bold", 29)
    c.drawCentredString(W / 2, 872, "FlowerConnect")
    c.setFillColor(INK)
    c.setFont("Times-Italic", 15)
    c.drawCentredString(W / 2, 849, "A hyperlocal flower marketplace and operations platform")
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 8.5)
    c.drawCentredString(W / 2, 829, "CUSTOMERS  /  FLORISTS  /  FARMERS  /  ADMINISTRATORS")

    left_x, right_x, col_w, top = 24, 510, 466, 810

    # Left column - project context
    y = section(c, left_x, top, col_w, 120, "Abstract", "01")
    paragraph(c,
        "FlowerConnect is a role-based web platform for local flower commerce. It brings together "
        "customer discovery and ordering, florist catalog and fulfilment operations, farmer deposits "
        "and ledgers, and administrator oversight. Location-aware browsing supports nearby shops, "
        "while a modular API and shared database coordinate the marketplace workflows.",
        left_x + 15, y, col_w - 30, "small")

    y = section(c, left_x, 680, col_w, 126, "Introduction", "02")
    paragraph(c,
        "Independent florists need a clear way to reach nearby customers and manage orders. Farmers "
        "and florists also need reliable records for supply and collections. Disconnected tools make "
        "discovery, inventory, order status, and account records harder to coordinate. FlowerConnect "
        "provides one web application with separate, access-controlled experiences for each role.",
        left_x + 15, y, col_w - 30, "small")

    y = section(c, left_x, 544, col_w, 150, "Objectives", "03")
    yy = y
    for text in [
        "Help customers discover local florists and available products by service area.",
        "Support the journey from catalog and cart through checkout, order fulfilment, and payment status.",
        "Give florists tools for products, stock, orders, POS, billing, and analytics.",
        "Provide farmer links, deposit and collection records, ledgers, and admin account oversight.",
    ]:
        yy = bullet(c, text, left_x + 16, yy, col_w - 32, "small", gap=3)

    y = section(c, left_x, 384, col_w, 190, "Role-based workflows", "04")
    workflow_rows = [
        ("CUSTOMER", "Choose area -> browse shops -> cart -> checkout -> track order"),
        ("FLORIST", "Manage catalog and stock -> accept and fulfil customer / B2B orders"),
        ("FARMER", "Link with florist -> record deposits and collections -> review ledger"),
        ("ADMIN", "Review accounts and operations -> audit status changes and records"),
    ]
    yy = y - 2
    for i, (role, flow) in enumerate(workflow_rows):
        row_y = yy - 29
        c.setFillColor(GREEN_PALE if i % 2 == 0 else HexColor("#f7f2e9"))
        c.roundRect(left_x + 14, row_y, col_w - 28, 24, 5, fill=1, stroke=0)
        c.setFillColor(GREEN)
        c.setFont("Helvetica-Bold", 7.4)
        c.drawString(left_x + 22, row_y + 8, role)
        paragraph(c, flow, left_x + 105, row_y + 19, col_w - 135, "tiny")
        yy = row_y - 7

    y = section(c, left_x, 184, col_w, 140, "Project at a glance", "05")
    cards = [("4", "user roles"), ("15", "frontend feature areas"), ("3", "backend layers")]
    card_w = (col_w - 46) / 3
    for i, (value, label) in enumerate(cards):
        cx = left_x + 15 + i * (card_w + 8)
        c.setFillColor(ROSE if i == 1 else GREEN_PALE)
        c.roundRect(cx, y - 68, card_w, 60, 7, fill=1, stroke=0)
        c.setFillColor(RED if i == 1 else GREEN)
        c.setFont("Times-Bold", 22)
        c.drawCentredString(cx + card_w / 2, y - 35, value)
        c.setFillColor(INK)
        c.setFont("Helvetica", 7.4)
        c.drawCentredString(cx + card_w / 2, y - 52, label)
    paragraph(c, "Feature count reflects the current frontend feature folders; backend layers are controller, service, and repository.",
              left_x + 15, y - 79, col_w - 30, "tiny")

    # Right column - method and architecture
    y = section(c, right_x, top, col_w, 264, "Methodology", "06")
    method_steps = [
        ("1", "Map roles and workflows", "Define customer, florist, farmer, and admin journeys."),
        ("2", "Design modular architecture", "Build a React client and versioned Spring Boot REST API."),
        ("3", "Implement domain features", "Keep controllers thin; place business rules in services."),
        ("4", "Persist and protect data", "Use JPA repositories, MySQL, Flyway, JWT, and role checks."),
        ("5", "Verify and package", "Run tests and frontend checks; build and run via Docker Compose."),
    ]
    yy = y - 1
    for idx, title, desc in method_steps:
        c.setFillColor(RED if idx == "5" else GREEN)
        c.circle(right_x + 25, yy - 10, 10, fill=1, stroke=0)
        c.setFillColor(PANEL)
        c.setFont("Helvetica-Bold", 8)
        c.drawCentredString(right_x + 25, yy - 13, idx)
        c.setFillColor(INK)
        c.setFont("Helvetica-Bold", 8.8)
        c.drawString(right_x + 45, yy - 5, title)
        paragraph(c, desc, right_x + 45, yy - 10, col_w - 62, "tiny")
        if idx != "5":
            c.setStrokeColor(BORDER)
            c.setLineWidth(1)
            c.line(right_x + 25, yy - 20, right_x + 25, yy - 34)
        yy -= 42

    y = section(c, right_x, 536, col_w, 194, "System architecture", "07")
    n1x = right_x + 18
    n2x = right_x + 126
    n3x = right_x + 248
    n4x = right_x + 364
    node(c, n1x, y - 54, 88, 43, "Web client", "React / TypeScript", GREEN_PALE)
    node(c, n2x, y - 54, 102, 43, "API + security", "Spring Boot / JWT", ROSE)
    node(c, n3x, y - 54, 100, 43, "Domain layers", "Controller / Service / Repo", GREEN_PALE, 7.7)
    node(c, n4x, y - 54, 82, 43, "Database", "MySQL / JPA", GOLD)
    arrow(c, n1x + 89, y - 33, n2x)
    arrow(c, n2x + 103, y - 33, n3x)
    arrow(c, n3x + 101, y - 33, n4x)
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 7.2)
    c.drawCentredString(right_x + col_w / 2, y - 70, "REST requests carry JWT identity; role checks protect each API boundary.")
    support_y = y - 113
    for i, (label, fill) in enumerate([
        ("Flyway migrations", GREEN_PALE),
        ("Image storage", GOLD),
        ("Email + notifications", ROSE),
        ("Docker Compose", GREEN_PALE),
    ]):
        bx = right_x + 16 + i * 110
        c.setFillColor(fill)
        c.setStrokeColor(BORDER)
        c.roundRect(bx, support_y, 102, 24, 5, fill=1, stroke=1)
        c.setFillColor(INK)
        c.setFont("Helvetica", 7.0)
        c.drawCentredString(bx + 51, support_y + 9, label)
    paragraph(c, "Three-tier backend structure with a shared relational data store; Redis is not part of the current v1 runtime.",
              right_x + 16, support_y - 8, col_w - 32, "tiny")

    y = section(c, right_x, 332, col_w, 180, "Results", "08")
    # Compact role/results table
    tx = right_x + 15
    tw = col_w - 30
    col1 = 91
    row_h = 20
    c.setFillColor(GREEN)
    c.roundRect(tx, y - row_h, tw, row_h, 4, fill=1, stroke=0)
    c.setFillColor(PANEL)
    c.setFont("Helvetica-Bold", 7.5)
    c.drawString(tx + 9, y - 15, "AREA")
    c.drawString(tx + col1 + 9, y - 15, "DELIVERED CAPABILITY")
    result_rows = [
        ("Marketplace", "Location-based discovery, catalog, cart, checkout, orders"),
        ("Florist ops", "Inventory, fulfilment, POS, billing, reviews, analytics"),
        ("Farmer tools", "Vendor links, deposits, collections, vendor-separated ledgers"),
        ("Administration", "Role-protected account and operations management"),
    ]
    for i, (area, capability) in enumerate(result_rows):
        ry = y - row_h * (i + 2)
        c.setFillColor(HexColor("#f7f2e9") if i % 2 == 0 else PANEL)
        c.rect(tx, ry, tw, row_h, fill=1, stroke=0)
        c.setStrokeColor(BORDER)
        c.setLineWidth(0.4)
        c.line(tx, ry, tx + tw, ry)
        c.setFillColor(GREEN)
        c.setFont("Helvetica-Bold", 7.2)
        c.drawString(tx + 9, ry + 8, area)
        paragraph(c, capability, tx + col1 + 9, ry + 18, tw - col1 - 16, "tiny")
    c.setStrokeColor(BORDER)
    c.line(tx + col1, y - row_h * 5, tx + col1, y)
    note_y = y - row_h * 5 - 11
    paragraph(c, "Validation: frontend build passed and Docker services reported healthy. Full test suites are not fully verified.",
              tx + 2, note_y, tw - 4, "tiny")

    y = section(c, right_x, 142, col_w, 100, "Conclusion", "09")
    paragraph(c,
        "FlowerConnect connects local customers, florists, and farmers through role-aware tools for "
        "discovery, orders, supply records, and administration.",
        right_x + 15, y, col_w - 30, "small")
    c.setFillColor(RED)
    c.roundRect(right_x + 15, 48, col_w - 30, 25, 6, fill=1, stroke=0)
    c.setFillColor(PANEL)
    c.setFont("Helvetica-Bold", 9.2)
    c.drawCentredString(right_x + col_w / 2, 57, "Local flowers. Connected commerce.")

    c.setFillColor(MUTED)
    c.setFont("Helvetica", 6.5)
    c.drawString(25, 22, "Sources: project architecture and progress documentation, current source structure, and Docker Compose configuration.")
    c.drawRightString(975, 22, "FLOWERCONNECT  |  PROJECT OVERVIEW")

    c.showPage()
    c.save()


if __name__ == "__main__":
    draw_poster()
